import React from "react";
import "../../styles/components/noteEtudiant.scss";

export default function NoteEtudiant() {
  const notes = [
    { id: 1, matiere: "Mathématiques", valeur: 15.5, coefficient: 3 },
    { id: 2, matiere: "Physique", valeur: 13.0, coefficient: 2 },
    { id: 3, matiere: "Chimie", valeur: 8.5, coefficient: 2 },
    { id: 4, matiere: "Informatique", valeur: 17.0, coefficient: 4 },
    { id: 5, matiere: "Français", valeur: 12.0, coefficient: 1 },
  ];

  const moyenneGenerale = (
    notes.reduce((acc, n) => acc + n.valeur * n.coefficient, 0) /
    notes.reduce((acc, n) => acc + n.coefficient, 0)
  ).toFixed(2);

  return (
    <div className="note-container">
      <h2>📚 Mes Notes</h2>

      <table className="note-table">
        <thead>
          <tr>
            <th>Matière</th>
            <th>Note</th>
            <th>Coefficient</th>
            <th>Appréciation</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr key={note.id}>
              <td>{note.matiere}</td>
              <td
                className={
                  note.valeur >= 10
                    ? "note-val good"
                    : note.valeur >= 8
                    ? "note-val medium"
                    : "note-val bad"
                }
              >
                {note.valeur}
              </td>
              <td>{note.coefficient}</td>
              <td>
                {note.valeur >= 16
                  ? "Excellent"
                  : note.valeur >= 14
                  ? "Très bien"
                  : note.valeur >= 12
                  ? "Bien"
                  : note.valeur >= 10
                  ? "Passable"
                  : "Insuffisant"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="moyenne-box">
        <h3>
          Moyenne Générale : <span>{moyenneGenerale}</span>
        </h3>
      </div>
    </div>
  );
}
