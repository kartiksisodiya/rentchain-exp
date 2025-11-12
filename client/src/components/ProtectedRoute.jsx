// src/components/ProtectedRoute.jsx
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { Context } from "../main";

export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user } = useContext(Context);

  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (requiredRole && user?.role !== requiredRole)
    return <Navigate to="/" replace />;

  return children;
}
