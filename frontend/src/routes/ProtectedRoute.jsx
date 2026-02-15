import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";

export default function ProtectedRoute({ children }) {

  const { user, loading } = useContext(AuthContext);

  // Still loading session
  if (loading) {
    return <div className="p-10">Chargement...</div>;
  }

  // Not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
