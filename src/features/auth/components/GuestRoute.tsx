import { Navigate, Outlet } from "react-router-dom";
import { Spinner } from "../../../shared/ui/Spinner";
import { useAuth } from "../AuthContext";

/** Login/signup pages: signed-in users are sent back to the weather page. */
export const GuestRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <Spinner className="m-auto" />;
  return user ? <Navigate to="/" replace /> : <Outlet />;
};
