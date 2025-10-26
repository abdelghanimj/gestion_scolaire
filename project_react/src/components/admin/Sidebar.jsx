import React from "react";
import "../../styles/components/sidebar.scss";
import { FaHome, FaUserGraduate, FaChalkboardTeacher, FaBook, FaClipboardList, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Sidebar() {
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
    <div className="sidebar">
      <h2>Gestion Scolaire</h2>

      <ul>
        <li>
          <Link to="/dashboard">
            <FaHome className="icon" /> Dashboard
          </Link>
        </li>
        <li>
          <Link to="/students">
            <FaUserGraduate className="icon" /> Étudiants
          </Link>
        </li>
        <li>
          <Link to="/teachers">
            <FaChalkboardTeacher className="icon" /> Enseignants
          </Link>
        </li>
        <li>
          <Link to="/classes">
            <FaBook className="icon" /> Classes
          </Link>
        </li>
        <li>
          <Link to="/notes">
            <FaClipboardList className="icon" /> Notes
          </Link>
        </li>
        <li className="logout" onClick={logout}>
          <FaSignOutAlt className="icon" /> Déconnexion
        </li>
      </ul>
    </div>
  );
}
