import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";

export default function ProtectedRoutes({ allowedRoles }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) return <h1>Loading...</h1>;

  if (!isAuthenticated) return <Navigate to="/" replace />;

  if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

  return <Outlet />;
}
