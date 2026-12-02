import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth";

// Only logged-in users (and optionally only certain roles)
export const ProtectedRoute = ({ roles }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
};

// Login and register pages: logged-in users are sent away
export const GuestRoute = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (user)
    return <Navigate to={location.state?.from?.pathname || "/"} replace />;
  return <Outlet />;
};
