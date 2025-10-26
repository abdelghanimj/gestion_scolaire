<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Note>
 */
class NoteFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
    {
       $etudiant = \App\Models\Etudiant::inRandomOrder()->first();
    $matiere = \App\Models\Matiere::inRandomOrder()->first();

    // Si la base est vide, on évite une erreur
    if (!$etudiant || !$matiere) {
        return [
            'valeur' => 0,
            'id_etudiant' => null,
            'id_matiere' => null,
        ];
    }

    return [
        'valeur' => $this->faker->numberBetween(0, 20),
        'id_etudiant' => $etudiant->id,
        'id_matiere' => $matiere->id,
    ];
    }
}
