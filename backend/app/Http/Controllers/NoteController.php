<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreNoteRequest;
use App\Models\Note;
use App\Models\Patient;
use Illuminate\Http\JsonResponse;

class NoteController extends Controller
{
    /**
     * Aduce toate notițele care aparțin unui pacient specific.
     * GET /api/v1/notes/{patientId}
     */
    public function getPatientNotes(int $patientId): JsonResponse
    {
        $patient = Patient::where('id', $patientId)
            ->firstOrFail();

        $notes = Note::where('patient_id', $patient->id)
            ->with('doctor:first_name,last_name,colour,department')
            ->latest()
            ->get();

        return response()->json([
            'status' => 'success',
            'count'  => $notes->count(),
            'notes'  => $notes
        ], 200);
    }

    /**
     * Creează o notiță medicală nouă pentru pacientul respectiv.
     * POST /api/v1/note/{patientId}
     */
    public function store(StoreNoteRequest $request, int $patientId): JsonResponse
    {
        $patient = Patient::where('id', $patientId)
            ->firstOrFail();

        $note = Note::create([
            'patient_id' => $patient->id,
            'doctor_id'  => auth('api')->id(),
            'note'       => $request->validated()['note'],
        ]);

        $note->load('doctor:first_name,last_name,colour,department');

        return response()->json([
            'status'  => 'success',
            'message' => 'Notița medicală a fost adăugată cu succes.',
            'note'    => $note
        ], 201);
    }
}
