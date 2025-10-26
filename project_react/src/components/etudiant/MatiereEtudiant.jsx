import React, { useEffect, useState } from "react";
import "../../styles/components/matiereEtudiant.scss";
import axios from "axios";

export default function MatiereEtudiant() {
  const matieres=[
    {
        id: 1,
        nom: "Mathématiques",
        coefficient: 3,
        enseignant: { nom: "Mme Dupont" }
      },
        {
        id: 2,
        nom: "Physique",
        coefficient: 2,
        enseignant: { nom: "M. Martin" }
        },
        {
        id: 3,
        nom: "Chimie",
        coefficient: 2,
        enseignant: { nom: "Mme Bernard" }
        },  
        {
        id: 4,
        nom: "Informatique",
    coefficient: 4,
        enseignant: { nom: "M. Durand" }
        }
        
    
  ];

 

  return (
    <div className="matiere-container">
      <h2>📘 Mes Matières</h2>

      {matieres.length > 0 ? (
        <div className="matiere-grid">
          {matieres.map((matiere) => (
            <div className="matiere-card" key={matiere.id}>
              <div className="matiere-header">
                <h3>{matiere.nom}</h3>
              </div>
              <div className="matiere-body">
                <p><strong>Professeur :</strong> {matiere.enseignant?.nom || "Non assigné"}</p>
                <p><strong>Coefficient :</strong> {matiere.coefficient}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-text">Aucune matière trouvée pour le moment.</p>
      )}
    </div>
  );
}
