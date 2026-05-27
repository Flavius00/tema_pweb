<?php
declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreUserRequest extends FormRequest
{
    /**
     * Determinarea dacă utilizatorul este autorizat să facă această cerere.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Regulile de validare aplicate cererii.
     */
    public function rules(): array
    {
        return [
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            'color'     => 'required|string|regex:/^#[0-9a-fA-F]{6}$/',
            'username'   => 'required|string|regex:/^[a-zA-Z0-9._]+$/|min:3|unique:users,username',
            'email'      => 'required|email|unique:users,email',
            'password'   => 'required|string|min:6',
            'role'       => 'required|string|in:doctor, admin',
            'department' => 'nullable|string|max:255',
        ];
    }

    /**
     * Mesaje de eroare personalizate (Opțional).
     */
    public function messages(): array
    {
        return [
            'username.unique' => 'Acest nume de utilizator este deja utilizat.',
            'email.unique'    => 'Această adresă de email este deja înregistrată.',
            'password.required' => 'Parola este obligatorie pentru conturile noi.',
            'role.in'         => 'Rolul selectat este invalid. Trebuie să fie System Admin, Doctor sau admin.',
        ];
    }
}
