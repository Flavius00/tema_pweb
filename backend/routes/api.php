<?php

declare(strict_types=1);

use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\ScanController;
use App\Http\Controllers\AiController;
use App\Http\Controllers\NoduleController;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

/*
|--------------------------------------------------------------------------
| API v1 - Clinical Curator (JWT Secured Architecture)
|--------------------------------------------------------------------------
*/

Route::get('/render-gif', function (Request $request) {
    $relativePath = $request->query('path');

    if (!$relativePath) {
        return response()->json(['error' => 'Parametrul path lipseste.'], 400);
    }

    // Calea de Windows tradusă pentru Linux-ul din WSL
    $absolutePath = "/mnt/c/Users/Flavius/Documents/PWEB/clinical_curator/" . $relativePath;

    // Normalizăm slash-urile pentru Linux (opțional, dar recomandat)
    $absolutePath = str_replace('\\', '/', $absolutePath);

    if (file_exists($absolutePath)) {
        return response()->file($absolutePath, [
            'Content-Type' => 'image/gif',
        ]);
    }

    // Lasă dd-ul pornit pentru un ultim test
    dd([
        'Fisierul_exista_fizic' => file_exists($absolutePath) ? 'DA' : 'NU',
        'Calea_pe_care_o_cauta_PHP' => $absolutePath,
        'Folderul_parinte_exista' => is_dir(dirname($absolutePath)) ? 'DA' : 'NU',
    ]);
});

// Rute Publice / Autentificare
Route::prefix('v1')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
});

// Rute Protejate prin JWT-Auth și Middleware-uri de Roluri
Route::middleware(['auth:api'])->prefix('v1')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    // -------------------------------------------------------------
    // RUTE STAFF MEDICAL & ADMIN (Doctori sau Administratori de sistem)
    // -------------------------------------------------------------
    Route::middleware(['role:doctor'])->group(function () {
        Route::get('/patients/{patient}/ai-summary', [AiController::class, 'getPatientSummary']);

        Route::get('/patients', [PatientController::class, 'index']);
        Route::get('/patient/{patientId}', [PatientController::class, 'show']);
        Route::post('/patient', [PatientController::class, 'store']);

        Route::get('/notes/{patientId}', [NoteController::class, 'getPatientNotes']);
        Route::post('/note/{patientId}', [NoteController::class, 'store']);

        Route::get('/nodules/{patientId}', [NoduleController::class, 'getPatientNodules']);
        Route::get('/scans/{scanId}/nodules', [NoduleController::class, 'getByScan']);
        Route::get('/nodule/{id}', [NoduleController::class, 'show']);

        Route::post('/scans/upload', [ScanController::class, 'upload']);
    });

    Route::middleware(['role:admin,doctor'])->group(function () {
        Route::get('/user/{userId}', [UserController::class, 'show']);
    });

    // -------------------------------------------------------------
    // RUTE EXCLUSIV MANAGEMENT ADMIN (Doar Administratorul poate adăuga/șterge medici)
    // -------------------------------------------------------------
    Route::middleware(['role:admin'])->group(function () {
        Route::get('/users', [UserController::class, 'index']);
        Route::post('/user', [UserController::class, 'store']);
        Route::put('/user/{userId}', [UserController::class, 'update']);
        Route::delete('/user/{userId}', [UserController::class, 'destroy']);
    });
});
