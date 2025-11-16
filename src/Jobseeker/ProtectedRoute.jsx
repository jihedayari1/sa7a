import { Navigate } from "react-router-dom";
import { getLoggedUser } from "../Jobseeker/auth/CheckAuth";

export default function ProtectedRoute({ children }) {
  const user = getLoggedUser();

  if (!user) {
    // Not logged in → navigate to frontend login page
    return <Navigate to="http://localhost:3000/login" replace />;
  }

  if (user.role !== "seeker") {
    // Wrong role → navigate to employer app
    return <Navigate to="http://localhost:3001" replace />;
  }

  return children;
}
