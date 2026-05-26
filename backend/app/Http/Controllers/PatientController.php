<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePatientRequest;
use App\Models\Patient;
use Illuminate\Http\JsonResponse;

class PatientController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Patient::with('doctor')->get(), 200);
    }

    public function store(StorePatientRequest $request): JsonResponse
    {
        $patient = Patient::create(array_merge(
            $request->validated(),
            ['doctor_id' => auth('api')->id(), 'status' => 'Pending Upload']
        ));

        return response()->json([
            'message' => 'Pacient adăugat cu succes.',
            'patient' => $patient
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $patient = Patient::with(['doctor', 'scans', 'notes', 'nodules'])->findOrFail($id);
        return response()->json($patient, 200);
    }
}
