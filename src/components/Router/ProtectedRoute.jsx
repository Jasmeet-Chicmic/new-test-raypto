import React from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { ROUTE_CONSTANTS } from "../../constants/routes.constants";

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = useAppSelector((state) => state.ui.isLoggedIn);

  if (!isLoggedIn) {
    return <Navigate to={ROUTE_CONSTANTS.HOME} replace />;
  }

  return children;
};

export default ProtectedRoute;
