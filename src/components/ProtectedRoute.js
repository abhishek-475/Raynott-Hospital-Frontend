import React from 'react';
import { Navigate } from 'react-router-dom';
import { apiUtils } from '../services/api';

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const token = apiUtils.getToken();
  
  // Check if user is authenticated
  if (!token) {
    return React.createElement(Navigate, { to: "/login", replace: true });
  }

  return children;
};

export default ProtectedRoute;