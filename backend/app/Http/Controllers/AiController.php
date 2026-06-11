<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use Illuminate\Http\Request;
use App\Models\Note;
use Illuminate\Support\Facades\Http;

class AiController extends Controller
{
    public function getPatientSummary($patientId)
    {
        $patient = Patient::with(['scans.nodules', 'notes'])->findOrFail($patientId);

        $totalScans = $patient->scans->count();
        $totalNodules = 0;
        foreach ($patient->scans as $scan) {
            $totalNodules += $scan->nodules->count();
        }

        $notesText = Note::where('patient_id', $patientId)->pluck('note')->implode("\n- ");

        // Construim promptul
        $prompt = "Ești un asistent medical virtual. Analizează următoarele date din sistem despre pacient și generează un rezumat clinic coerent, scurt și profesional în limba română. Evidențiază aspectele importante:\n\n";
        $prompt .= "Nume: {$patient->name}\n";
        $prompt .= "Număr scanări CT: {$totalScans}\n";
        $prompt .= "Număr total de noduli detectați: {$totalNodules}\n";

        if (!empty($notesText)) {
            $prompt .= "Notițe medicale existente:\n- {$notesText}\n\n";
        } else {
            $prompt .= "Nu există notițe medicale adiționale.\n\n";
        }

        $prompt .= "Te rog să oferi un rezumat structurat și să nu inventezi detalii care nu sunt prezente mai sus.";

        // Apelăm Groq API (Llama 3)
        $response = Http::withoutVerifying() // Păstrăm asta ca să nu ai probleme de SSL pe Windows/WSL
            ->withToken(env('GROQ_API_KEY'))
            ->post('https://api.groq.com/openai/v1/chat/completions', [
                'model' => 'llama-3.1-8b-instant', // <--- AICI ESTE FIX-UL
                'messages' => [
                    ['role' => 'system', 'content' => 'Ești un asistent medical AI profesionist.'],
                    ['role' => 'user', 'content' => $prompt]
                ],
                'temperature' => 0.3,
            ]);

        if ($response->successful()) {
            return response()->json([
                'summary' => $response->json('choices.0.message.content')
            ]);
        }

        // Returnăm o eroare curată dacă totuși pică ceva
        return response()->json([
            'message' => 'Eroare la generarea rezumatului. Te rugăm să încerci din nou.',
            'error_details' => $response->json() // Poți șterge linia asta la prezentare dacă nu vrei să se vadă detalii tehnice în consolă
        ], 500);

        return response()->json(['message' => 'Eroare la conectarea cu modulul AI.'], 500);
    }
}
