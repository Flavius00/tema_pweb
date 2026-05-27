<?php
declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePatientRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|min:3|max:255',
            'age' => 'required|integer|min:18|max:120',
            'patient_id' => 'required|string|unique:patients,patient_id',
            'status' => 'nullable|string|in:Pending Upload, Processing, Completed',
            'last_scan' => 'nullable|date',
        ];
    }
}
