import { Navigate } from "react-router-dom";
import { isAdminAuthed } from "../api/auth";

export default function ProtectedRoute({ children }) {
  if (!isAdminAuthed()) return <Navigate to="/admin/login" replace />;
  return children;
}
