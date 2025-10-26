import React, { useEffect, useState } from "react";
import "../../../styles/components/student.scss";
import axios from "axios";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
export default function StudentList() {
const[students,setStudents]=useState([]);
const navigate=useNavigate();
useEffect(()=>{
  axios.get('http://127.000.1:8000/api/etudiants').then((res)=>setStudents(res.data));
},[]);
const handleDelete = (id) => {
  Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: "Cette action est irréversible !",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      axios.delete(`http://127.0.0.1:8000/api/etudiants/${id}`)
        .then((res) => {
          setStudents(students.filter(student => student.id !== id));
          Swal.fire(
            'Supprimé !',
            'L\'étudiant a été supprimé.',
            'success'
          )
        })
        .catch((err) => Swal.fire('Erreur', 'Impossible de supprimer', 'error'));
    }
  });
};
  return (
    <div className="student-list">
      
      <h2>Liste des Étudiants</h2>
      <button className="add" onClick={()=>navigate('/addStudent')}>
          <FaPlus /> Ajouter Étudiant
        </button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
             <th>Date de Naissance</th>
             <th>Email</th>
           
            <th>Classe</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.nom} {student.prenom}</td>
              <td>{student.dateNaissance}</td>
              <td>{student.email}</td>
              <td>{student.classe.nom}</td>
              <td>
                <button className="edit" onClick={()=>navigate(`/editStudent/${student.id}`)}><FaEdit /></button>
                <button className="delete" onClick={()=>handleDelete(student.id)}><FaTrash /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
