<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    use HasFactory;
    protected $fillable = ['id_etudiant', 'id_matiere', 'valeur'];
    protected $table = 'notes';
    protected $foreignKey = 'id_etudiant';
    protected $foreignKeyMatiere = 'id_matiere';
    public function etudiant(){
        return $this->belongsTo(Etudiant::class, 'id_etudiant');
    }
    public function matiere(){
        return $this->belongsTo(Matiere::class, 'id_matiere');
    }

}
