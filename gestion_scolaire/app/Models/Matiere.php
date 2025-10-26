<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Matiere extends Model
{
    use HasFactory;
    protected $fillable = ['nom', 'coefficient'];
    protected $table = 'matieres';
    public function notes(){
        return $this->hasMany(Note::class, 'id');
    }
    public function enseignants(){
        return $this->belongsTo(Enseignant::class, 'id');
    }

}
