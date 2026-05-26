<?php
declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Aduce o listă cu toți utilizatorii (staff-ul medical).
     * GET /api/v1/users
     */
    public function index(): JsonResponse
    {
        $users = User::all();
        return response()->json($users, 200);
    }

    /**
     * Aduce toate detaliile despre un singur utilizator.
     * GET /api/v1/user/{userId}
     */
    public function show(int $userId): JsonResponse
    {
        $user = User::findOrFail($userId);
        return response()->json($user, 200);
    }

    /**
     * Pentru a crea un utilizator nou (Exclusiv System Admin).
     * POST /api/v1/user
     */
    public function store(StoreUserRequest $request): JsonResponse
    {
        $validatedData = $request->validated();

        $validatedData['password'] = Hash::make($validatedData['password']);

        $user = User::create($validatedData);

        return response()->json([
            'status'  => 'success',
            'message' => 'Utilizatorul a fost adăugat cu succes în sistem.',
            'user'    => $user
        ], 201);
    }

    /**
     * Updatează datele despre un utilizator existent.
     * PUT /api/v1/user/{userId}
     */
    public function update(UpdateUserRequest $request, int $userId): JsonResponse
    {
        $user = User::findOrFail($userId);

        $validatedData = $request->validated();

        // Dacă s-a trimis o parolă nouă, o criptăm, altfel o eliminăm din array-ul de update pentru a nu o suprascrie cu null
        if (!empty($validatedData['password'])) {
            $validatedData['password'] = Hash::make($validatedData['password']);
        } else {
            unset($validatedData['password']);
        }

        $user->update($validatedData);

        return response()->json([
            'status'  => 'success',
            'message' => 'Datele utilizatorului au fost actualizate cu succes.',
            'user'    => $user
        ], 200);
    }

    /**
     * Șterge un utilizator din sistem (Exclusiv System Admin).
     * DELETE /api/v1/user/{userId}
     */
    public function destroy(int $userId): JsonResponse
    {
        $user = User::findOrFail($userId);

        if (auth('api')->id() == $user->id) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Nu vă puteți șterge propriul cont de administrator din sesiune.'
            ], 400);
        }

        $user->delete();

        return response()->json([
            'status'  => 'success',
            'message' => 'Utilizatorul a fost eliminat definitiv din sistem.'
        ], 200);
    }
}
