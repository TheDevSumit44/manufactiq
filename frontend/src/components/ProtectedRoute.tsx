import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: "operator" | "engineer" | "admin" | ("operator" | "engineer" | "admin")[];
}

export default function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const { currentUser, userProfile } = useAuth();

  // No loading state - just check auth immediately
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userProfile) {
    const allowedRoles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!allowedRoles.includes(userProfile.role) && userProfile.role !== "admin") {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <>{children}</>;
}
