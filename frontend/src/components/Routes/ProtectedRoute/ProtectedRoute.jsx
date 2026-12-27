import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../../../context/useAuth.js";
import './ProtectedRoute.css'
function ProtectedRoute() {
  const { isAuthenticated, isAuthLoading } = useAuth();

  const location = useLocation();

  // Wait until session validation completes
  if (isAuthLoading) {
    return <p className="session-verification">Verifying your session...</p>;
  }

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
        }}
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;