import axios from 'axios';
import { API_CONFIG, AUTH_CONFIG, ERROR_MESSAGES, SUCCESS_MESSAGES } from '../config/config';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(AUTH_CONFIG.TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
      localStorage.removeItem(AUTH_CONFIG.USER_KEY);
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Authentication service
const authService = {
  // Register a new user
  async register(userData) {
    try {
      const response = await apiClient.post('/auth/register', {
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        password: userData.password,
        phone: userData.phone
      });
      
      return {
        success: true,
        data: response.data,
        message: response.data.message || SUCCESS_MESSAGES.REGISTRATION_SUCCESS
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || ERROR_MESSAGES.VALIDATION_ERROR,
        error: error.response?.data || error.message
      };
    }
  },

  // Login user
  async login(credentials) {
    try {
      const response = await apiClient.post('/auth/login', {
        email: credentials.email,
        password: credentials.password
      });
      
      // Store token and user data
      const { token, userId, email, name, role } = response.data;
      localStorage.setItem(AUTH_CONFIG.TOKEN_KEY, token);
      localStorage.setItem(AUTH_CONFIG.USER_KEY, JSON.stringify({
        userId,
        email,
        name,
        role
      }));
      
      return {
        success: true,
        data: response.data,
        message: response.data.message || SUCCESS_MESSAGES.LOGIN_SUCCESS
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || ERROR_MESSAGES.UNAUTHORIZED,
        error: error.response?.data || error.message
      };
    }
  },

  // Logout user
  async logout(logoutData = {}) {
    try {
      const currentUser = this.getCurrentUser();
      const token = this.getToken();
      
      console.log('Logout attempt:', { currentUser, hasToken: !!token });
      
      if (currentUser && token) {
        // Call logout API endpoint
        const response = await apiClient.post('/auth/logout', {
          userId: currentUser.userId,
          logoutReason: logoutData.reason || 'User initiated logout',
          deviceInfo: logoutData.deviceInfo || navigator.userAgent
        });
        
        console.log('Logout API response:', response.data);
        
        // Clear local storage regardless of API response
        localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
        localStorage.removeItem(AUTH_CONFIG.USER_KEY);
        
        return {
          success: true,
          data: response.data,
          message: SUCCESS_MESSAGES.LOGOUT_SUCCESS
        };
      } else {
        console.log('No user data or token found, clearing local storage only');
        
        // Clear local storage even if no user data
        localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
        localStorage.removeItem(AUTH_CONFIG.USER_KEY);
        
        return {
          success: true,
          message: SUCCESS_MESSAGES.LOGOUT_SUCCESS
        };
      }
    } catch (error) {
      console.error('Logout error:', error);
      
      // Clear local storage even if API call fails
      localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
      localStorage.removeItem(AUTH_CONFIG.USER_KEY);
      
      return {
        success: true,
        message: SUCCESS_MESSAGES.LOGOUT_SUCCESS,
        error: error.response?.data || error.message
      };
    }
  },

  // Get current user
  getCurrentUser() {
    const user = localStorage.getItem(AUTH_CONFIG.USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem(AUTH_CONFIG.TOKEN_KEY);
  },

  // Get auth token
  getToken() {
    return localStorage.getItem(AUTH_CONFIG.TOKEN_KEY);
  },

  // Refresh token (if needed in the future)
  async refreshToken() {
    try {
      const response = await apiClient.post('/auth/refresh');
      const { token } = response.data;
      localStorage.setItem(AUTH_CONFIG.TOKEN_KEY, token);
      return { success: true, token };
    } catch (error) {
      return {
        success: false,
        message: ERROR_MESSAGES.UNAUTHORIZED,
        error: error.response?.data || error.message
      };
    }
  }
};

export default authService; 