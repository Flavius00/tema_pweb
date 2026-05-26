<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;

class StoreNoduleRequest extends FormRequest
{
    /**
     * Determină dacă utilizatorul este autorizat să facă acest request.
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
            'scan_id'      => 'required|exists:scans,id',
            'nodule_name'  => 'required|string|max:255',
            'risk_status'  => 'nullable|string|max:255',
            'volume'       => 'nullable|string|max:255',
            'diameter'     => 'nullable|string|max:255',
            'coordinates'  => 'required|string', // ex: "[124, 256, 42]"
            'confidence'   => 'nullable|string|max:255',
            'contrast'     => 'nullable|string|max:255',
            'thickness'    => 'nullable|string|max:255',
            'gif_path'     => 'nullable|string|max:255',
        ];
    }

    /**
     * Tratarea eșecului de validare pentru a returna un răspuns JSON consistent.
     */
    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'errors' => $validator->errors()
        ], 422));
    }
}
