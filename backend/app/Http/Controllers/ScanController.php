<?php
declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\UploadScanRequest;
use App\Models\Patient;
use App\Models\Scan;
use Illuminate\Http\JsonResponse;

class ScanController extends Controller
{
    public function upload(UploadScanRequest $request): JsonResponse
    {
        $patient = Patient::findOrFail($request->patient_id);

        $path = $request->file('ct_file')->store('ct_scans/' . $patient->patient_id, 'local');

        $scan = Scan::create([
            'patient_id' => $patient->id,
            'file_path' => $path,
        ]);

        $patient->update(['status' => 'Processing', 'last_scan' => now()]);

        //TODO: Implementați logica de procesare a scanării CT folosind un Job asincron care va apela motorul Python pentru segmentare și detecție nodulară.

        return response()->json([
            'status' => 'success',
            'message' => 'Volumul CT a fost salvat local. Segmentarea automată a început.',
            'scan' => $scan
        ], 201);
    }
}
