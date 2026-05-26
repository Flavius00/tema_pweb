<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreNoteRequest extends FormRequest
{
    /**
     * Determinarea dacă utilizatorul este autorizat să facă această cerere.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Regulile de validare aplicate conținutului notiței.
     */
    public function rules(): array
    {
        return [
            'note' => 'required|string|min:5|max:10000',
        ];
    }

    /**
     * Mesaje de eroare personalizate în limba română.
     */
    public function messages(): array
    {
        return [
            'note.required' => 'Conținutul notei medicale nu poate fi gol.',
            'note.min'      => 'O notă medicală trebuie să conțină cel puțin 5 caractere.',
            'note.max'      => 'O notă medicală nu poate depăși 10.000 de caractere.',
        ];
    }
}
