<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Etudiant extends Model
{
    use HasFactory;
    protected $fillable = ['nom', 'prenom','dateNaissance','email', 'id_classe'];
    protected $table = 'etudiants';
    protected $foreignKey = 'id_classe';
    public function classe(){
        return $this->belongsTo(Classe::class, 'id_classe');
    }
    public function notes(){
        return $this->hasMany(Note::class, 'id_etudiant');
    }
}
