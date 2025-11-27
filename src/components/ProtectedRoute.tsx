import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "../store";
import type { Role } from "../features/auth/types";

export default function ProtectedRoute({
  children,
  roles,
}: {
  children: ReactNode;
  roles?: Role[];
}) {
  const { user } = useAppSelector((s) => s.auth);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return user.role === "OFFICER" ? (
      <Navigate to="/clients" replace />
    ) : (
      <Navigate to={`/profile/${user.id}`} replace />
    );
  }

  return <>{children}</>;
}
