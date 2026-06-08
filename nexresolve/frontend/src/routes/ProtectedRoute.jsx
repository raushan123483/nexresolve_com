import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/common/Loader';

// Requires authentication
export const PrivateRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <Loader fullScreen />;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

// Requires admin role
export const AdminRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <Loader fullScreen />;
  if (!user) return <Navigate to="/login" replace />;
  return user.role === 'admin' ? <Outlet /> : <Navigate to="/dashboard" replace />;
};

// Redirect logged-in users away from auth pages
export const PublicRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <Loader fullScreen />;
  if (user) return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />;
  return <Outlet />;
};