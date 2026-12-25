import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../../../context/useAuth.js";
import getRedirectPath from "../../../utils/getRedirectPath.js";

function PublicRoute() {
  const { isAuthenticated, isAuthLoading } = useAuth();
  const location = useLocation();

  if (isAuthLoading) {
    return <p>Verifying your session...</p>;
  }

  if (isAuthenticated) {
    return <Navigate to={getRedirectPath(location)} replace />;
  }

  return <Outlet />;
}

export default PublicRoute;
