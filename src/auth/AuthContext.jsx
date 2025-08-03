import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../api/authService';

// Create authentication context
const AuthContext = createContext();

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state on app load
  useEffect(() => {
    const initializeAuth = () => {
      const currentUser = authService.getCurrentUser();
      const hasToken = authService.isAuthenticated();
      
      if (currentUser && hasToken) {
        setUser(currentUser);
        setIsAuthenticated(true);
        console.log('✅ User authenticated:', currentUser.email);
      } else {
        // For development, provide a fallback user if no auth exists
        const fallbackUser = {
          name: 'Demo User',
          email: 'demo@securebank.in',
          avatar: '/src/images/user-avatar-32.png',
          customerId: 'CUST123456789',
          accountType: 'Premium'
        };
        
        // Only set fallback in development mode
        if (process.env.NODE_ENV === 'development') {
          console.log('🔄 Development mode: Using fallback user');
          setUser(fallbackUser);
          setIsAuthenticated(true);
          // Store fallback user in localStorage
          localStorage.setItem('user', JSON.stringify(fallbackUser));
          localStorage.setItem('authToken', 'demo-token-' + Date.now());
        }
      }
      
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    setLoading(true);
    try {
      const result = await authService.login(credentials);
      
      if (result.success) {
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
        setIsAuthenticated(true);
        console.log('✅ Login successful:', currentUser.email);
        return { success: true, message: result.message };
      } else {
        console.warn('❌ Login failed:', result.message);
        return { success: false, message: result.message };
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      return { success: false, message: 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    setLoading(true);
    try {
      const result = await authService.register(userData);
      
      if (result.success) {
        console.log('✅ Registration successful');
        return { success: true, message: result.message };
      } else {
        console.warn('❌ Registration failed:', result.message);
        return { success: false, message: result.message };
      }
    } catch (error) {
      console.error('❌ Registration error:', error);
      return { success: false, message: 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = async (logoutData = {}) => {
    setLoading(true);
    try {
      const result = await authService.logout(logoutData);
      setUser(null);
      setIsAuthenticated(false);
      console.log('✅ Logout successful');
      return result;
    } catch (error) {
      // Ensure logout happens even if API call fails
      setUser(null);
      setIsAuthenticated(false);
      console.log('✅ Logout completed (API call failed)');
      return { success: true, message: 'Logout successful' };
    } finally {
      setLoading(false);
    }
  };

  // Update user function
  const updateUser = (userData) => {
    setUser(userData);
    console.log('✅ User updated:', userData.email);
  };

  // Check if user has specific permissions
  const hasPermission = (permission) => {
    if (!user) return false;
    
    // Add permission logic here based on user role/type
    const userPermissions = {
      'Premium': ['read', 'write', 'transfer', 'invest'],
      'Standard': ['read', 'write'],
      'Basic': ['read']
    };
    
    return userPermissions[user.accountType]?.includes(permission) || false;
  };

  // Get user's account type
  const getAccountType = () => {
    return user?.accountType || 'Basic';
  };

  // Check if user is premium
  const isPremium = () => {
    return getAccountType() === 'Premium';
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateUser,
    hasPermission,
    getAccountType,
    isPremium
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext; 