import React from 'react';
import { useAuth } from '../auth/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

const NavigationGuard = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-violet-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // If user is authenticated and trying to access auth pages or landing page, redirect to dashboard
  if (isAuthenticated && (location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/forgot-password' || location.pathname === '/')) {
    navigate('/dashboard', { replace: true });
    return null;
  }

  // If user is not authenticated and trying to access protected pages, redirect to landing page
  if (!isAuthenticated && location.pathname !== '/' && location.pathname !== '/login' && location.pathname !== '/register' && location.pathname !== '/forgot-password') {
    navigate('/', { replace: true });
    return null;
  }

  return children;
};

export default NavigationGuard; 