<?php

namespace App\Jobs;

use App\Models\Scan;
use App\Models\Nodule;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Symfony\Component\Process\Process;
use Symfony\Component\Process\Exception\ProcessFailedException;

class ProcessCtScanJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Crează o nouă instanță de Job.
     */
    public function __construct(
        protected Scan $scan,
    ) {}

    /**
     * Execuția efectivă a Jobului în fundal.
     */
    public function handle(): void
    {
        $filePath = storage_path('app/private/' . $this->scan->file_path);
        $scriptPath = base_path('ai_engine/predict.py');

        $process = new Process(['python3', $scriptPath, '--scan_id', $this->scan->id, '--file_path', $filePath]);
        $process->setTimeout(300);

        try {
            $process->mustRun();

            $output = $process->getOutput();
            $result = json_decode($output, true);

            if (json_last_error() !== JSON_ERROR_NONE || !isset($result['nodules'])) {
                throw new \Exception("Scriptul Python nu a returnat un format JSON valid. Output: " . $output);
            }

            foreach ($result['nodules'] as $noduleData) {
                Nodule::create([
                    'scan_id'      => $this->scan->id,
                    'patient_id'   => $this->scan->patient_id,
                    'nodule_name'  => $noduleData['nodule_name'],
                    'risk_status'  => $noduleData['risk_status'] ?? 'unknown',
                    'volume'       => $noduleData['volume'] ?? null,
                    'diameter'     => $noduleData['diameter'] ?? null,
                    'coordinates'  => is_array($noduleData['coordinates']) ? json_encode($noduleData['coordinates']) : $noduleData['coordinates'],
                    'confidence'   => $noduleData['confidence'] ?? null,
                    'contrast'     => $noduleData['contrast'] ?? null,
                    'thickness'    => $noduleData['thickness'] ?? null,
                    'gif_path'     => $noduleData['gif_path'] ?? null,
                ]);
            }

            $this->scan->update(['status' => 'completed']);
            Log::info("Scanarea ID {$this->scan->id} a fost procesată cu succes. Toți nodulii și GIF-urile aferente au fost salvate.");
            // Actualizăm starea pacientului pe baza noilor rezultate AI
            $this->scan->patient->update([
                'last_scan' => now(),
                'status' => count($result['nodules']) > 0 ? 'Action Required' : 'No Nodules Detected'
            ]);
        } catch (ProcessFailedException | \Exception $exception) {
            $this->scan->update(['status' => 'failed']);
            Log::error("Eroare la procesarea AI pentru scanarea ID {$this->scan->id}: " . $exception->getMessage());
        }
    }
}
