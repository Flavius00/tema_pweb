<?php

declare(strict_types=1);

use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\ScanController;
use App\Http\Controllers\NoduleController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API v1 - Clinical Curator (JWT Secured Architecture)
|--------------------------------------------------------------------------
*/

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

    // -------------------------------------------------------------
    // RUTE EXCLUSIV MANAGEMENT ADMIN (Doar Administratorul poate adăuga/șterge medici)
    // -------------------------------------------------------------
    Route::middleware(['role:admin'])->group(function () {
        Route::get('/users', [UserController::class, 'index']);
        Route::get('/user/{userId}', [UserController::class, 'show']);
        Route::post('/user', [UserController::class, 'store']);
        Route::put('/user/{userId}', [UserController::class, 'update']);
        Route::delete('/user/{userId}', [UserController::class, 'destroy']);
    });
});
