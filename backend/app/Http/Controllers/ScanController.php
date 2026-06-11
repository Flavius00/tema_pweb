<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\UploadScanRequest;
use App\Models\Patient;
use App\Models\Scan;
use Illuminate\Http\JsonResponse;
use App\Jobs\ProcessCtScanJob;
use Illuminate\Support\Str; // <-- NU UITA să adaugi acest import pentru UUID!

class ScanController extends Controller
{
    public function upload(UploadScanRequest $request): JsonResponse
    {
        $patient = Patient::findOrFail($request->patient_id);

        $mhdFile = $request->file('mhd_file');
        $rawFile = $request->file('raw_file');

        $uniqueName = Str::uuid()->toString();

        $mhdFileName = $uniqueName . '.mhd';
        $rawFileName = $uniqueName . '.raw';

        // 1. Salvăm fișierele fizice pe discul privat
        $mhdFile->storeAs('scans', $mhdFileName, 'private');
        $rawPath = $rawFile->storeAs('scans', $rawFileName, 'private');

        // =====================================================================
        // REZOLVARE INJECTARE METADATE CLINICE:
        // Rescriem conținutul text al fișierului .mhd pentru a potrivi pointerul intern cu noul UUID .raw
        // =====================================================================
        $mhdFullPath = storage_path('app/private/scans/' . $mhdFileName);

        if (file_exists($mhdFullPath)) {
            $mhdContent = file_get_contents($mhdFullPath);

            // Folosim un regex pentru a înlocui linia ElementDataFile indiferent de ce scria original
            $mhdContent = preg_replace('/ElementDataFile\s*=\s*.*/', 'ElementDataFile = ' . $rawFileName, $mhdContent);

            file_put_contents($mhdFullPath, $mhdContent);
        }
        // =====================================================================

        // 2. Creăm înregistrarea scanării
        $scan = Scan::create([
            'patient_id' => $patient->id,
            'file_path'  => $rawPath,
            'status'     => 'processing'
        ]);

        $patient->update([
            'status' => 'Processing',
            'last_scan' => now()
        ]);

        ProcessCtScanJob::dispatch($scan);

        return response()->json([
            'status' => 'success',
            'message' => 'Ambele componente ale volumului CT au fost sincronizategeometric și salvate. Procesarea AI a început.',
            'scan' => $scan
        ], 201);
    }
}
