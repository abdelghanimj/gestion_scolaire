import React, { useState } from "react";
import "../../styles/components/profilEtudiant.scss";
import { FaUserCircle, FaEnvelope, FaLock, FaEdit } from "react-icons/fa";

export default function ProfilEtudiant() {
  const [editMode, setEditMode] = useState(false);
  const [etudiant, setEtudiant] = useState({
    nom: "Abdelghani Moujniba",
    email: "abdelghani.moujniba@example.com",
    classe: "3ème année - Informatique",
    motDePasse: "********",
  });

  const handleEditToggle = () => setEditMode(!editMode);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEtudiant({ ...etudiant, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEditMode(false);
    alert("Profil mis à jour avec succès !");
  };

  return (
    <div className="profil-etudiant">
      <h2>👤 Profil Étudiant</h2>

      <div className="profil-card">
        <div className="profil-header">
          <FaUserCircle size={100} className="avatar" />
          <h3>{etudiant.nom}</h3>
          <p>{etudiant.classe}</p>
        </div>

        {!editMode ? (
          <div className="profil-infos">
            <div className="info-item">
              <FaEnvelope className="icon" />
              <span>{etudiant.email}</span>
            </div>

            <div className="info-item">
              <FaLock className="icon" />
              <span>{etudiant.motDePasse}</span>
            </div>

            <button className="btn-edit" onClick={handleEditToggle}>
              <FaEdit /> Modifier le profil
            </button>
          </div>
        ) : (
          <form className="profil-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nom complet</label>
              <input
                type="text"
                name="nom"
                value={etudiant.nom}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={etudiant.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Mot de passe</label>
              <input
                type="password"
                name="motDePasse"
                value={etudiant.motDePasse}
                onChange={handleChange}
                required
              />
            </div>

            <div className="btns">
              <button type="submit" className="btn-save">
                Enregistrer
              </button>
              <button type="button" className="btn-cancel" onClick={handleEditToggle}>
                Annuler
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
