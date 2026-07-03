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

class ProcessCtScanJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $timeout = 600; // Timeout de 10 minute pentru job

    public function __construct(
        protected Scan $scan,
    ) {}

    public function handle(): void
    {
        // 1. Căile din perspectiva WSL (Linux)
        $linuxFilePath = storage_path('app/private/' . $this->scan->file_path);
        $windowsScriptPath = 'C:\Users\Flavius\Documents\PWEB\clinical_curator\ai_engine\predict.py';

        // 2. Traducem căile în format de Windows folosind utilitarul 'wslpath -w'
        // Deoarece python.exe este o aplicație de Windows, are nevoie de căi de Windows
        $windowsFilePath = trim(shell_exec("wslpath -w " . escapeshellarg($linuxFilePath)));

        // 3. Calea din WSL către executabilul Python din mediul tău de Conda din Windows
        // În WSL, partiția C: este montată în /mnt/c/
        // Înlocuiește 'NumeleTău' și 'mediu_ai' cu valorile tale reale
        $pythonWindowsExe = '/mnt/c/Users/Flavius/AppData/Local/Programs/Python/Python310/python.exe';

        // 4. Construim procesul pentru Symfony
        $process = new Process([
            $pythonWindowsExe,
            $windowsScriptPath,
            '--scan_id',
            $this->scan->id,
            '--file_path',
            $windowsFilePath
        ]);

        $process->setTimeout(300000); // Timeout de 5 minute pentru procesul Python

        try {
            $process->mustRun();

            $output = $process->getOutput();
            $result = json_decode($output, true);

            if (json_last_error() !== JSON_ERROR_NONE || !isset($result['nodules'])) {
                throw new \Exception("Scriptul Python nu a returnat un format JSON valid. Output: " . $output);
            }

            // predict.py semnalează o eroare internă chiar și cu exit 0 în unele
            // cazuri; tratăm explicit statusul returnat.
            if (($result['status'] ?? 'success') === 'error') {
                throw new \Exception("Eroare în pipeline-ul AI: " . ($result['message'] ?? 'necunoscută'));
            }

            foreach ($result['nodules'] as $noduleData) {
                Nodule::create([
                    'scan_id'      => $this->scan->id,
                    'patient_id'   => $this->scan->patient_id,
                    'nodule_name'  => $noduleData['nodule_name'] ?? 'Nodule',
                    'risk_status'  => $noduleData['risk_status'] ?? 'unknown',
                    'volume'       => $noduleData['volume'] ?? null,
                    'diameter'     => $noduleData['diameter'] ?? null,
                    'coordonates'  => is_array($noduleData['coordonates']) ? json_encode($noduleData['coordonates']) : $noduleData['coordonates'],
                    'confidance'   => $noduleData['confidence'] ?? null,
                    // coloana contrast este NOT NULL (default 'Ultravist'); nu
                    // trimitem niciodată null.
                    'contrast'     => $noduleData['contrast'] ?? 'Ultravist',
                    // coloana gif_url este NOT NULL; folosim string gol ca fallback.
                    'gif_url'      => $noduleData['gif_url'] ?? '',
                ]);
            }

            $this->scan->update(['status' => 'completed']);
            Log::info("Scanarea ID {$this->scan->id} a fost procesată cu succes via Windows Conda.");

            $this->scan->patient->update([
                'last_scan' => now(),
                'status' => count($result['nodules']) > 0 ? 'Action Required' : 'No Nodules Detected'
            ]);
        } catch (\Exception $exception) {
            $this->scan->update(['status' => 'failed']);
            Log::error("Eroare la procesarea AI în Windows din WSL pentru scanarea ID {$this->scan->id}: " . $exception->getMessage());
        }
    }
}
