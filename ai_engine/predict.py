import argparse
import contextlib
import json
import os
import sys
from pathlib import Path

# ---------------------------------------------------------------------------
# Make sibling modules importable regardless of the working directory the job
# launches us from (WSL launches a Windows python.exe with an arbitrary CWD).
# ---------------------------------------------------------------------------
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
if CURRENT_DIR not in sys.path:
    sys.path.insert(0, CURRENT_DIR)

import torch

import config
from detect import detect_scan, load_model, save_detection_slice


def log(message):
    """Log to stderr so stdout stays a clean JSON channel for the PHP job."""
    print(f"[AI ENGINE] {message}", file=sys.stderr, flush=True)


def resolve_mhd_path(file_path):
    path = Path(file_path)
    mhd = path if path.suffix.lower() == ".mhd" else path.with_suffix(".mhd")
    if not mhd.exists():
        raise FileNotFoundError(
            f"MetaImage header not found next to the volume: {mhd}"
        )
    return mhd


def risk_status_for(probability):
    return "high" if probability >= 0.90 else "moderate"


def main():
    parser = argparse.ArgumentParser(
        description="Detect lung nodules in a CT scan and emit JSON for the "
                    "Laravel processing job.")
    parser.add_argument("--scan_id", required=True, type=str)
    parser.add_argument("--file_path", required=True, type=str,
                        help="path to the .raw (or .mhd) file on disk")
    parser.add_argument("--threshold", type=float, default=0.75,
                        help="CNN probability threshold for a detection")
    parser.add_argument("--checkpoint", type=str,
                        default=str(config.CHECKPOINT_DIR / "best.pt"))
    args = parser.parse_args()

    try:
        mhd_path = resolve_mhd_path(args.file_path)
        uid = mhd_path.stem

        checkpoint = Path(args.checkpoint)
        if not checkpoint.exists():
            raise FileNotFoundError(f"Model checkpoint not found: {checkpoint}")

        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        log(f"Loading model on {device} from {checkpoint}")
        model = load_model(str(checkpoint), device)

        # detect_scan() prints its own progress to stdout; redirect that to
        # stderr so it can never corrupt our JSON payload.
        with contextlib.redirect_stdout(sys.stderr):
            volume, origin, spacing, candidates, detections = detect_scan(
                mhd_path, uid, model, device, args.threshold)

        log(f"{len(detections)} detections out of {len(candidates)} candidates "
            f"at threshold {args.threshold}")

        # Per-scan output directory for the slice previews served to the UI.
        out_dir = Path(CURRENT_DIR) / "output" / str(args.scan_id)
        out_dir.mkdir(parents=True, exist_ok=True)

        nodules = []
        for i, det in enumerate(detections, start=1):
            world = det["centroid_world"]                # (x, y, z) mm
            probability = float(det["probability"])

            image_name = f"nodule_{i}.png"
            gif_url = ""
            try:
                with contextlib.redirect_stdout(sys.stderr):
                    save_detection_slice(volume, det, out_dir / image_name)
                gif_url = f"ai_engine/output/{args.scan_id}/{image_name}"
            except Exception as image_error:  # noqa: BLE001
                log(f"Could not render preview for nodule {i}: {image_error}")

            nodules.append({
                "nodule_name": f"Nodule #{i}",
                "risk_status": risk_status_for(probability),
                "volume": round(float(det["volume_mm3"]), 2),
                "diameter": round(float(det["equiv_diameter_mm"]), 2),
                "coordonates": {
                    "x": round(float(world[0]), 1),
                    "y": round(float(world[1]), 1),
                    "z": round(float(world[2]), 1),
                    "slice_z": int(det["slice_z"]),
                },
                "confidence": round(probability, 3),
                "contrast": "Ultravist",
                # gif_url column is NOT NULL in the DB; never emit null.
                "gif_url": gif_url,
            })

        print(json.dumps({
            "status": "success",
            "scan_id": args.scan_id,
            "num_candidates": len(candidates),
            "nodules": nodules,
        }))
        sys.exit(0)

    except Exception as error:  # noqa: BLE001
        log(f"CRITICAL INFERENCE ERROR: {error}")
        # Still emit valid JSON so the job gets a clear, parseable failure.
        print(json.dumps({
            "status": "error",
            "scan_id": args.scan_id,
            "message": str(error),
            "nodules": [],
        }))
        sys.exit(1)


if __name__ == "__main__":
    main()
