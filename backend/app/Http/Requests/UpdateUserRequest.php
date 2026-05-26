<?php
declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $userId = $this->route('userId');

        return [
            'first_name' => 'sometimes|required|string|max:255',
            'last_name'  => 'sometimes|required|string|max:255',
            'username'   => 'sometimes|required|string|alpha_num|min:3|unique:users,username,' . $userId,
            'email'      => 'sometimes|required|email|unique:users,email,' . $userId,
            'password'   => 'sometimes|nullable|string|min:6',
            'role'       => 'sometimes|required|string|in:doctor, admin',
            'department' => 'sometimes|nullable|string|max:255',
        ];
    }
}
