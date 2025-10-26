<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ClasseController;
use App\Http\Controllers\EnseignantController;
use App\Http\Controllers\EtudiantController;
use App\Http\Controllers\NoteController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/
Route::resource('etudiants', App\Http\Controllers\EtudiantController::class);
Route::resource('classes', App\Http\Controllers\ClasseController::class);
Route::resource('matieres', App\Http\Controllers\MatiereController::class);
Route::resource('notes', App\Http\Controllers\NoteController::class);
Route::resource('teachers', App\Http\Controllers\EnseignantController::class);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout']);
Route::middleware(['auth:sanctum', 'role:admin'])->get('/admin/dashboard', function () {
    return 'Dashboard admin';
});
Route::get('/EtudiantCount',[EtudiantController::class,'indexCounteur']);
Route::get('/TeacherCount',[EnseignantController::class,'IndexTeacher']);
Route::get('/ClassesCount',[ClasseController::class,'IndexClasses']);
Route::get('/NoteCount',[NoteController::class,'IndexNotes']);
// Route::middleware('auth:sanctum')->get('/user', function (Request $request) {

//     return $request->user();
// });
Route::post('/login', [AuthController::class,'login']);
Route::middleware('auth:sanctum')->get('/user', [AuthController::class,'user']);
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class,'logout']);

// Dashboards protégés
Route::middleware(['auth:sanctum','role:admin'])->get('/dashboard/admin', function(){ return 'Admin Dashboard'; });
Route::middleware(['auth:sanctum','role:enseignant'])->get('/dashboard/enseignant', function(){ return 'Enseignant Dashboard'; });
Route::middleware(['auth:sanctum','role:etudiant'])->get('/dashboard/etudiant', function(){ return 'Etudiant Dashboard'; });