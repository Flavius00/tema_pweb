<?php
declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email' => 'required|email|exists:users,email',
            'password' => 'required|string|min:6',
        ];
    }

    public function messages(): array
    {
        return [
            'email.exists' => 'Contul cu acest email nu a fost găsit în sistem.',
            'password.required' => 'Parola este obligatorie pentru autentificare.',
            'password.min' => 'Parola trebuie să aibă cel puțin 6 caractere.',
        ];
    }
}
