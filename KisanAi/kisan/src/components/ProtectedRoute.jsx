import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { accessToken } = useContext(AuthContext);

  // If not logged in, redirect to login
  if (!accessToken) return <Navigate to="/login" replace />;

  return children;
}