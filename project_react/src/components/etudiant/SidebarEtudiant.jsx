import React from "react";
import "../../styles/components/SidebarEtudiant.scss";
import { FaHome, FaBook, FaClipboardList, FaUser, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function SidebarEtudiant() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/api/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 🧹 Supprimer les infos locales
      localStorage.removeItem("token");
      localStorage.removeItem("role");

      console.log("✅ Déconnexion réussie !");
      navigate("/"); // ou /login selon ta route
    } catch (err) {
      console.error("❌ Erreur de déconnexion :", err);
      navigate("/");
    }
  };
  return (
    <div className="sidebar-etudiant">
      <div className="sidebar-header">
        <img src="/logo.png" alt="SmartSchool Logo" className="logo" />
        <h2>SmartSchool</h2>
      </div>

      <ul className="sidebar-menu">
        <li>
          <Link to="/etudiant/dashboard">
            <FaHome /> <span>Accueil</span>
          </Link>
        </li>
        <li>
          <Link to="/etudiant/matieres">
            <FaBook /> <span>Mes Matières</span>
          </Link>
        </li>
        <li>
          <Link to="/etudiant/notes">
            <FaClipboardList /> <span>Mes Notes</span>
          </Link>
        </li>
        <li>
          <Link to="/etudiant/profil">
            <FaUser /> <span>Profil</span>
          </Link>
        </li>
        <li className="logout">
          <Link to="/logout" onClick={()=>logout()}>
            <FaSignOutAlt /> <span>Déconnexion</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
