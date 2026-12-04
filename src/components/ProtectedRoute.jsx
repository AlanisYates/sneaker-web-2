import React from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { LoadingCircle } from "./LoadingCircle";
import { Box } from "@mui/material";

export const ProtectedRoute = ({
  redirectPath = "/login",
  children,
  requireRole = null, // Default to null, making it optional
}) => {
  const { user: clerkUser, isSignedIn, isLoaded } = useUser();

  if (!isLoaded) {
    return <Box sx={{ width: "100%", height: "100vh", display: "flex" }}><LoadingCircle /></Box>;
  }

  if (!isSignedIn) {
    return <Navigate to={redirectPath} replace />;
  }

  if (requireRole) {
    // Never trust client-writable unsafeMetadata for the "admin" role.
    const unsafeRole = clerkUser?.unsafeMetadata?.role;
    const userRole = clerkUser?.publicMetadata?.role ?? (unsafeRole === "admin" ? null : unsafeRole);
    const allowedRoles = Array.isArray(requireRole) ? requireRole : [requireRole];

    if (!allowedRoles.includes(userRole)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
};
