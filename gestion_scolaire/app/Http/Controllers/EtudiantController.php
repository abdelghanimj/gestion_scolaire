<?php

namespace App\Http\Controllers;

use App\Http\Requests\RequestEtudiant;
use App\Models\Classe;
use App\Models\Etudiant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class EtudiantController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $students=Etudiant::with('classe')->get();
        return $students;
    }
    public function indexCounteur(){
        $etudiantCount=DB::table('etudiants')->count();
        return $etudiantCount;
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
   

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(RequestEtudiant $request)
    {
        $etudiant=$request->validated();
         Etudiant::create($etudiant);
        return response()->json(['message'=>'Etudiant ajouté avec succès'],201);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Etudiant  $etudiant
     * @return \Illuminate\Http\Response
     */
    public function show(Etudiant $etudiant)
    {
        return $etudiant;
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Etudiant  $etudiant
     * @return \Illuminate\Http\Response
     */
    public function edit(Etudiant $etudiant)
    {
       
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Etudiant  $etudiant
     * @return \Illuminate\Http\Response
     */
    public function update(RequestEtudiant $request, Etudiant $etudiant)
    {
        $etudiantData=$request->validated();
        $etudiant->update($etudiantData);
        return response()->json(['message'=>'Etudiant modifié avec succès'],200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Etudiant  $etudiant
     * @return \Illuminate\Http\Response
     */
    public function destroy(Etudiant $etudiant)
    {
        $etudiant->delete();
        return response()->json(['message'=>'Etudiant supprimé avec succès'],200);
    }
}
