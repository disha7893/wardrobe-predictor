// src/components/ProtectedRoute.jsx
// Wraps any route that requires authentication.
// Unauthenticated visitors are silently redirected to /login,
// with their intended destination saved so we can send them back
// after a successful login.

import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  const location        = useLocation();

  if (!currentUser) {
    // Pass the attempted URL as state so Login can redirect back
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
