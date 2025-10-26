import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // 🚫 Pas connecté
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // ⚠️ Rôle non autorisé
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // ✅ Autorisé
  return children;
}
