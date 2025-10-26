<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RequestEtudiant extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules()
    {
        return [
            'nom'=>'required|string|max:255',
            'prenom'=>'required|string|max:255',
            'dateNaissance'=>'required|date',
            'email'=>'required|string|email|max:255|unique:etudiants',
            'id_classe'=>'required|exists:classes,id',
        ];
    }
}
