import { useAuth } from "@features/layout";
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export const PrivateRoute = () => {
  const auth = useAuth();
  if (!auth.token) return <Navigate to="/signin" />;
  return <Outlet />;
};
