import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: "operator" | "engineer" | "admin" | ("operator" | "engineer" | "admin")[];
}

export default function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole) {
    const allowedRoles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!allowedRoles.includes(user?.role!) && user?.role !== "admin") {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <>{children}</>;
}
