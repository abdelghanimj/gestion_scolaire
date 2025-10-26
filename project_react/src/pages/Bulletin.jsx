import React, { useEffect, useState } from "react";
import "../styles/bulletin.scss";
import { FaStar } from "react-icons/fa";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function Bulletin() {
  const { id } = useParams();
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/notes/${id}`)
      .then((res) => setNotes(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (notes.length === 0) return <p>Chargement...</p>;

  const student = notes[0].etudiant; // informations de l'étudiant
  const average =
    notes.reduce((acc, note) => acc + note.valeur, 0) / notes.length;

  return (
    <div className="bulletin">
      <h2>Bulletin de {student.prenom} {student.nom}</h2>
      <p>Classe : {student.id_classe}</p>

      <div className="subjects">
        {notes.map((note, index) => (
          <div className="subject-card" key={index}>
            <h3>{note.matiere.nom}</h3>
            <div className="note">
              <FaStar className="icon" /> {note.valeur}/20
            </div>
          </div>
        ))}
      </div>

      <div className="average">
        <h3>Moyenne générale :</h3>
        <span>{average.toFixed(2)}/20</span>
      </div>
    </div>
  );
}
