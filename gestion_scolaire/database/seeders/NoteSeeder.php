<?php

namespace Database\Seeders;

use App\Models\Note;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class NoteSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
         $etudiants = \App\Models\Etudiant::all();
    $matieres = \App\Models\Matiere::all();

    foreach ($etudiants as $etudiant) {
        foreach ($matieres as $matiere) {
            \App\Models\Note::create([
                'valeur' => rand(0, 20),
                'id_etudiant' => $etudiant->id,
                'id_matiere' => $matiere->id,
            ]);
        }
    }
    }
}
