import React, { useRef } from "react";
import { FaPrint } from "react-icons/fa";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "../styles/bulletin.scss";

export default function PrintBulletin({ student, notes }) {
  const bulletinRef = useRef();

  const handlePrint = () => {
    const input = bulletinRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${student.prenom}_${student.nom}_bulletin.pdf`);
    });
  };

  const average =
    notes.reduce((acc, note) => acc + note.valeur, 0) / notes.length;

  return (
    <div>
      <button className="print-button" onClick={handlePrint}>
        <FaPrint /> Imprimer le Bulletin
      </button>

      <div className="bulletin" ref={bulletinRef}>
        <h2>Bulletin de {student.prenom} {student.nom}</h2>
        <p>Classe : {student.id_classe}</p>

        <div className="subjects">
          {notes.map((note, index) => (
            <div className="subject-card" key={index}>
              <h3>{note.matiere.nom}</h3>
              <div className="note">
                {note.valeur}/20
              </div>
            </div>
          ))}
        </div>

        <div className="average">
          <h3>Moyenne générale :</h3>
          <span>{average.toFixed(2)}/20</span>
        </div>
      </div>
    </div>
  );
}
