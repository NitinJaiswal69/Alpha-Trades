import { useAuth } from "./useAuth";

const frontendOrigin = import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";
const loginUrl = `${frontendOrigin.replace(/\/$/, "")}/login`;

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-vh-100 d-flex align-items-center justify-content-center text-secondary">Checking your session…</div>;
  if (!user) {
    window.location.replace(loginUrl);
    return null;
  }
  return children;
};

export default ProtectedRoute;
