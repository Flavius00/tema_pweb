<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Nodule;
use App\Models\Scan;
use App\Http\Requests\StoreNoduleRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use App\Http\Controllers\Controller;

class NoduleController extends Controller
{
    /**
     * Returnează toți nodulii asociați unei scanări specifice pentru galerie.
     */
    public function getByScan(int $scanId): JsonResponse
    {
        $scan = Scan::find($scanId);
        if (!$scan) {
            return response()->json(['message' => 'Scan not found'], 404);
        }

        $nodules = Nodule::where('scan_id', $scanId)->get()->map(function ($nodule) {
            return [
                'id'          => $nodule->id,
                'nodule_name' => $nodule->nodule_name,
                'risk_status' => $nodule->risk_status,
                'volume'      => $nodule->volume,
                'diameter'    => $nodule->diameter,
                'coordinates' => $nodule->coordinates,
                'confidence'  => $nodule->confidence,
                'contrast'    => $nodule->contrast,
                'thickness'   => $nodule->thickness,
                'gif_url'     => $nodule->gif_path ? asset(Storage::url($nodule->gif_path)) : null,
                'created_at'  => $nodule->created_at,
            ];
        });

        return response()->json([
            'status'  => 'success',
            'scan_id' => $scanId,
            'nodules' => $nodules
        ], 200);
    }

    /**
     * Returnează detaliile unui singur nodul.
     */
    public function show(int $id): JsonResponse
    {
        $nodule = Nodule::find($id);

        if (!$nodule) {
            return response()->json(['message' => 'Nodule not found'], 404);
        }

        return response()->json([
            'status' => 'success',
            'data'   => [
                'id'          => $nodule->id,
                'nodule_name' => $nodule->nodule_name,
                'risk_status' => $nodule->risk_status,
                'volume'      => $nodule->volume,
                'diameter'    => $nodule->diameter,
                'coordinates' => $nodule->coordinates,
                'confidence'  => $nodule->confidence,
                'contrast'    => $nodule->contrast,
                'thickness'   => $nodule->thickness,
                'gif_url'     => $nodule->gif_path ? asset(Storage::url($nodule->gif_path)) : null,
            ]
        ], 200);
    }

    /**
     * Salvează un nodul nou folosind validarea din StoreNoduleRequest.
     */
    public function store(StoreNoduleRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $scan = Scan::findOrFail($validated['scan_id']);

        $nodule = Nodule::create([
            'scan_id'     => $validated['scan_id'],
            'patient_id'  => $scan->patient_id,
            'nodule_name' => $validated['nodule_name'],
            'risk_status' => $validated['risk_status'] ?? 'unknown',
            'volume'      => $validated['volume'] ?? null,
            'diameter'    => $validated['diameter'] ?? null,
            'coordinates' => $validated['coordinates'],
            'confidence'  => $validated['confidence'] ?? null,
            'contrast'    => $validated['contrast'] ?? null,
            'thickness'   => $validated['thickness'] ?? null,
            'gif_path'    => $validated['gif_path'] ?? null,
        ]);

        return response()->json([
            'status'  => 'created',
            'message' => 'Nodule data saved successfully',
            'data'    => $nodule
        ], 201);
    }
}
