import React from "react";
import "../../styles/components/notes.scss";
import { FaEdit, FaTrash, FaStar } from "react-icons/fa";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";

export default function NoteList() {
  const navigate=useNavigate();
  const[notes,setNotes]=React.useState([]);
  React.useEffect(()=>{
    axios.get('http://127.000.1:8000/api/notes').then((res)=>setNotes(res.data));
  },[]);


  return (
    <div className="note-list">
      <h2>Liste des Notes</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Étudiant</th>
            <th>Matière</th>
            <th>Note</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr key={note.id} onClick={() => navigate(`/notes/${note.id}`)}>
              
              <td>{note.id}</td>
              <td>{note.etudiant.nom} {note.etudiant.nom}</td>
              <td>{note.matiere.nom}</td>
              <td>
                <FaStar className="icon" /> {note.valeur}
              </td>
              <td>
                <button className="edit"><FaEdit /></button>
                <button className="delete"><FaTrash /></button>
              </td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
