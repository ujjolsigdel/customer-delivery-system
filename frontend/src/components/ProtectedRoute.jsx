import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  if (loading) return <div style={{ padding: 40, textAlign: "center" }}>Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;

  const allowed = !role
    ? true
    : Array.isArray(role)
    ? role.includes(user.role)
    : user.role === role;

  if (!allowed) return <Navigate to="/unauthorised" replace />;

  return children;
}