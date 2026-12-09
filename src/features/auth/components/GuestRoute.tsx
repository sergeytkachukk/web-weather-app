import { CircularProgress } from "@mui/material";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";

/** Login/signup pages: signed-in users are sent back to the weather page. */
export const GuestRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <CircularProgress sx={{ m: "auto" }} />;
  return user ? <Navigate to="/" replace /> : <Outlet />;
};
