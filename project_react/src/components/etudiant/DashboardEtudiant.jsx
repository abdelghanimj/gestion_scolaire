import React from "react";
import "../../styles/components/dashboardEtudiant.scss";
import { FaUserGraduate, FaBookOpen, FaStar, FaClipboardList } from "react-icons/fa";

export default function DashboardEtudiant() {
  // Données simulées
  const etudiant = {
    nom: "Abdelghani Moujniba",
    classe: "3ème année - Informatique",
    moyenne: 14.8,
    totalMatieres: 5,
    notes: [
      { matiere: "Mathématiques", note: 15.5 },
      { matiere: "Physique", note: 13.0 },
      { matiere: "Informatique", note: 17.0 },
      { matiere: "Chimie", note: 12.0 },
      { matiere: "Français", note: 14.5 },
    ],
  };

  return (
    <div className="dashboard-etudiant">
      <h2>🎓 Tableau de bord étudiant</h2>

      {/* Section Profil */}
      <div className="etudiant-header">
        <div className="avatar">
          <FaUserGraduate size={60} color="#3498db" />
        </div>
        <div className="info">
          <h3>{etudiant.nom}</h3>
          <p>{etudiant.classe}</p>
        </div>
      </div>

      {/* Cartes résumé */}
      <div className="stats-grid">
        <div className="stat-card">
          <FaStar className="icon" />
          <h4>Moyenne Générale</h4>
          <p>{etudiant.moyenne}</p>
        </div>

        <div className="stat-card">
          <FaBookOpen className="icon" />
          <h4>Matières</h4>
          <p>{etudiant.totalMatieres}</p>
        </div>

        <div className="stat-card">
          <FaClipboardList className="icon" />
          <h4>Notes Supérieures à 15</h4>
          <p>{etudiant.notes.filter((n) => n.note >= 15).length}</p>
        </div>
      </div>

      {/* Dernières notes */}
      <div className="notes-section">
        <h3>📘 Dernières Notes</h3>
        <table className="notes-table">
          <thead>
            <tr>
              <th>Matière</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {etudiant.notes.map((n, index) => (
              <tr key={index}>
                <td>{n.matiere}</td>
                <td
                  className={
                    n.note >= 15 ? "note good" : n.note >= 10 ? "note medium" : "note bad"
                  }
                >
                  {n.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
