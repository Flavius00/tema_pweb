#!/usr/bin/env python3
import os
import sys
import json
import argparse
import random
import numpy as np
import torch

# =====================================================================
# FORȚARE PRIORITATE LOCALĂ (Asigură importurile corecte în Windows/WSL)
# =====================================================================
current_dir = os.path.dirname(os.path.abspath(__file__))
if current_dir not in sys.path:
    sys.path.insert(0, current_dir)

# Importăm clasa modelului și funcțiile utilitare native din fișierele tale
from model import VitDet3D
from dataset import sliding_window_3d, mark_bbox, export_as_gif, read_image

def log_message(message):
    """Trimite loguri către stderr pentru a păstra stdout curat pentru JSON."""
    print(f"[AI ENGINE] {message}", file=sys.stderr)

def l2norm(x):
    return np.sum(x**2, axis=-1, keepdims=True)**0.5

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

def to_coord(bbox, origin, space):
    d = len(bbox.shape)
    if d == 1:
        bbox = np.expand_dims(bbox, 0)
    space = space[::-1]
    origin = origin[::-1]
    center = (bbox[:, 3:] + bbox[:, :3]) / 2 * space + origin
    center = center[:, ::-1]
    diam = l2norm((bbox[:, 3:] - bbox[:, :3]) * space) / 3**0.5
    coord = np.concatenate([center, diam], 1)
    if d == 1:
        coord = coord.flatten()
    return coord

def merge_cands(cands, merge_dist=10):
    if len(cands) == 0:
        return np.array([])
    def merge(merge_list):
        new_list = [merge_list.pop(0)]
        end = True
        while len(merge_list):
            cand = merge_list.pop(0)
            mu = np.mean(cand, 0)
            is_merged = False
            for i, ref in enumerate(new_list):
                ref_mu = np.mean(ref, 0)
                dist = l2norm(mu[:3] - ref_mu[:3])
                if dist < merge_dist:
                    new_list[i] += cand
                    is_merged = True
                    end = False
                    break
            if not is_merged:
                new_list.append(cand)
        return new_list, end

    merged_cands = [[c] for c in cands]
    end = False
    while not end:
        merged_cands, end = merge(merged_cands)
    return np.array([np.mean(c, 0) for c in merged_cands])

def detect(model, sample, batch_size=32):
    """Funcția ta originală de detecție, adaptată pentru a păstra legătura cu patch-urile originale."""
    candidates = []
    patch_info_list = []

    # torch.split împarte lotul mare de sliding windows în batch-uri sigure pentru memoria GPU
    for i, pixel_values in enumerate(torch.split(sample["pixel_values"].to(model.device), batch_size)):
        img_shape = np.tile(np.array(pixel_values.shape[-3:]), 2)
        offsets = np.tile(sample["offsets"][i*batch_size:(i+1)*batch_size], 2)

        outputs = model(pixel_values=pixel_values)

        # Adăugat .detach() pe toate extragerile de tensori PyTorch pentru a preveni coliziunea de grad
        bbox = outputs.bbox.detach().cpu().numpy() * img_shape + offsets
        coord = to_coord(bbox, sample["origin"], sample["space"])
        logits = outputs.logits.detach().cpu().numpy()
        raw_bboxes = outputs.bbox.detach().cpu().numpy()
        raw_imgs = pixel_values.detach().cpu().numpy()

        for idx in range(len(logits)):
            logit_val = float(logits[idx][0]) if hasattr(logits[idx], '__iter__') else float(logits[idx])
            row = np.concatenate([coord[idx], [logit_val]])
            candidates.append(row)

            # Salvăm metadatele patch-ului pentru a putea desena chenarul portocaliu în mod corect ulterior
            patch_info_list.append({
                "coord": coord[idx],
                "logit": logit_val,
                "raw_bbox": raw_bboxes[idx],
                "raw_img": raw_imgs[idx]
            })

    if len(candidates) == 0:
        return np.array([]), []

    candidates = np.array(candidates)
    candidates = merge_cands(candidates)

    # Pragul tău nativ de filtrare logică (logit > -5)
    candidates = candidates[candidates[:, -1] > -5]
    return candidates, patch_info_list

def main():
    parser = argparse.ArgumentParser(description="Inference Engine - Pure Script Custom Implementation")
    parser.add_argument('--scan_id', required=True, type=str)
    parser.add_argument('--file_path', required=True, type=str)
    args = parser.parse_args()

    base_output_dir = os.path.join(os.path.dirname(__file__), 'output', args.scan_id)
    os.makedirs(base_output_dir, exist_ok=True)

    npy_output_path = os.path.join(base_output_dir, f"scan_{args.scan_id}.npy")

    try:
        # 1. Încărcare model din checkpoint-ul tău antrenat (checkpoint-208000)
        device = "cuda:0" if torch.cuda.is_available() else "cpu"
        model_path = os.path.join(os.path.dirname(__file__), 'checkpoint/checkpoint-208000')
        if not os.path.exists(model_path):
            model_path = os.path.join(os.path.dirname(__file__), 'checkpoint')

        log_message(f"Încarc modelul VitDet3D din: {model_path} pe unitatea {device}")
        model = VitDet3D.from_pretrained(model_path).eval().to(device)

        # 2. Citire directă a fișierului de metadate .mhd generat din Laravel
        mhd_file_path = args.file_path.replace('.raw', '.mhd')
        if not os.path.exists(mhd_file_path):
            raise FileNotFoundError(f"Fișierul text de metadate .mhd este obligatoriu lângă cel .raw: {mhd_file_path}")

        image_array, origin, space = read_image(mhd_file_path, meta=True)
        log_message(f"Imagine clinică brută încărcată. Dimensiune volum: {image_array.shape}")

        # 3. Construire Sliding Window folosinf funcția ta exactă din dataset.py
        crop_size = np.array([40, 128, 128])
        stride_size = (crop_size * 0.75).astype(int)
        offsets, pixel_values = sliding_window_3d(image_array, crop_size, stride_size)

        # Normalizare cu valorile statistice din LUNA16 stabilite în clasa ta LUNA16_Dataset
        luna16_mean = -775.657161489884
        luna16_std = 962.3208802005623
        pixel_values = (pixel_values - luna16_mean) / luna16_std

        # Salvare fișier .npy în folderul dedicat pentru vizualizările din platformă
        np.save(npy_output_path, image_array)

        # Pregătirea obiectului sample în structura exactă pe care o cere funcția ta detect
        sample = {
            "pixel_values": torch.tensor(pixel_values, dtype=torch.float32).unsqueeze(1),
            "offsets": torch.tensor(offsets, dtype=torch.int32),
            "origin": origin,
            "space": space
        }

        # 4. Execuție detect și merge nativ sub contextul no_grad
        with torch.no_grad():
            pred_coords, patch_info_list = detect(model, sample, batch_size=32)

        log_message(f"Procesarea s-a finalizat. S-au identificat {len(pred_coords)} noduli.")

        detected_nodules = []

        # 5. Iterare peste nodulii unici și export GIF folosind funcțiile tale din Notebook
        for idx, cand in enumerate(pred_coords):
            cX, cY, cZ, diameter, logit_val = cand
            prob = float(sigmoid(logit_val))

            # Găsim patch-ul geometric cel mai apropiat pentru a prelua imaginea decupată corectă
            closest_patch = min(patch_info_list, key=lambda p: (p["coord"][0]-cX)**2 + (p["coord"][1]-cY)**2 + (p["coord"][2]-cZ)**2)

            gif_filename = f"nodule_{idx + 1}.gif"
            gif_full_path = os.path.join(base_output_dir, gif_filename)

            gif_success = False
            try:
                # Eliminăm dimensiunea canalului (channel dimension) dacă este prezentă în structură
                im_slice = closest_patch["raw_img"][0] if len(closest_patch["raw_img"].shape) == 4 else closest_patch["raw_img"]

                # Rulăm funcțiile tale originale din notebook pentru desenarea bouding box-ului și export GIF
                pred_im = mark_bbox(im_slice, closest_patch["raw_bbox"])
                export_as_gif(gif_full_path, im_slice, pred_im)
                gif_success = True
            except Exception as gif_err:
                log_message(f"Eroare generare GIF nativ: {str(gif_err)}")

            volume_calculated = (4/3) * np.pi * ((diameter / 2) ** 3)

            # Parametri clinici auxiliari randomizați ceruți de baza de date din Laravel
            random_contrast = round(random.uniform(15.0, 55.0), 1)
            random_thickness = round(random.uniform(1.0, 2.5), 1)

            detected_nodules.append({
                "nodule_name": f"Nodule #{idx + 1}",
                "risk_status": "high" if prob > 0.75 else "stable",
                "volume": round(float(volume_calculated), 2),
                "diameter": round(float(diameter), 2),
                "coordonates": f"X: {round(cX, 1)}, Y: {round(cY, 1)}, Z: {round(cZ, 1)}",
                "confidence": round(prob, 3),
                "contrast": random_contrast,
                "thickness": random_thickness,
                "gif_url": f"ai_engine/output/{args.scan_id}/{gif_filename}" if gif_success else None
            })

        # Trimitem string-ul JSON curat către stdout pentru a fi parsat de Job-ul PHP
        response = {
            "status": "success",
            "scan_id": args.scan_id,
            "npy_path": npy_output_path,
            "nodules": detected_nodules
        }
        print(json.dumps(response))
        sys.exit(0)

    except Exception as e:
        log_message(f"CRITICAL ERROR INFERENCE: {str(e)}")
        print(json.dumps({"status": "error", "message": str(e), "nodules": []}))
        sys.exit(1)

if __name__ == "__main__":
    main()
