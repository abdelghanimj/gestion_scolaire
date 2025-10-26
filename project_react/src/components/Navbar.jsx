import React from "react";
import "../styles/components/navbar.scss";
import { FaHome, FaUserGraduate, FaChalkboardTeacher, FaBook, FaClipboardList, FaBell, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <div className="menu-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Gestion Scolaire</h2>
        <ul>
          <li><FaHome className="icon" /> Dashboard</li>
          <li><FaUserGraduate className="icon" /> Étudiants</li>
          <li><FaChalkboardTeacher className="icon" /> Enseignants</li>
          <li><FaBook className="icon" /> Classes</li>
          <li><FaClipboardList className="icon" /> Notes</li>
        </ul>
      </aside>

      {/* Main content */}
      <div className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div className="search">
            <input type="text" placeholder="Rechercher..." />
          </div>
          <div className="actions">
            <FaBell className="icon" />
            <FaUserCircle className="icon profile" />
          </div>
        </header>

        {/* Dashboard */}
        <div className="dashboard-area">
          <h1>Bienvenue dans le Dashboard</h1>
          {/* Ici tu peux intégrer ton Dashboard.jsx */}
        </div>
      </div>
    </div>
  );
}
