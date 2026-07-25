import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RequireAuth({ children }) {
  const { isAuthenticated, hydrated } = useAuth();
  const location = useLocation();

  // AuthProvider hydrates from localStorage inside a useEffect, which runs
  // after the first render — without this guard, an already-logged-in user
  // would flash-redirect to /login before hydration catches up.
  if (!hydrated) return null;

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  }

  return children;
}
