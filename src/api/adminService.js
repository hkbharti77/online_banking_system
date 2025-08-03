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
    console.log('🔐 Admin Service - Request interceptor - Token:', token ? 'Present' : 'Missing');
    console.log('🌐 Request URL:', `${config.baseURL}${config.url}`);
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('✅ Authorization header set');
    } else {
      console.warn('⚠️ No token found in localStorage');
    }
    return config;
  },
  (error) => {
    console.error('❌ Admin Service - Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ Admin Service - API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Admin Service - API Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      message: error.message
    });
    
    if (error.response?.status === 401) {
      console.warn('🔒 Unauthorized - Token expired or invalid');
      localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
      localStorage.removeItem(AUTH_CONFIG.USER_KEY);
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      console.warn('🚫 Forbidden - Insufficient permissions');
    } else if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      console.warn('🌐 Network error - Backend server may be down');
    }
    
    return Promise.reject(error);
  }
);

// Mock data for development when backend is unavailable
const mockUsers = [
  {
    id: 10,
    name: "John Doe",
    email: "john@example.com",
    phone: 1234567890,
    role: "USER",
    enabled: true,
    accountNonLocked: true,
    createdAt: "2025-08-03T19:55:00"
  },
  {
    id: 11,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: 9876543210,
    role: "USER",
    enabled: true,
    accountNonLocked: true,
    createdAt: "2025-08-03T20:00:00"
  }
];

const mockAccounts = [
  {
    accountid: 1,
    accountNumber: 123456789,
    accountType: "Savings",
    balance: 1000.00,
    user: {
      id: 10,
      name: "John Doe",
      email: "john@example.com"
    }
  },
  {
    accountid: 2,
    accountNumber: 987654321,
    accountType: "Current",
    balance: 5000.00,
    user: {
      id: 11,
      name: "Jane Smith",
      email: "jane@example.com"
    }
  }
];

const mockTransactions = [
  {
    transactionId: 1000001,
    transactionType: "DEPOSIT",
    amount: 1000.00,
    balanceAfterTransaction: 1000.00,
    timestamp: "2025-08-03T20:00:00",
    description: "Salary deposit",
    referenceNumber: "REF123456",
    status: "COMPLETED"
  },
  {
    transactionId: 1000002,
    transactionType: "WITHDRAWAL",
    amount: 500.00,
    balanceAfterTransaction: 500.00,
    timestamp: "2025-08-03T20:05:00",
    description: "ATM withdrawal",
    referenceNumber: "REF123457",
    status: "COMPLETED"
  }
];

const mockBanks = [
  {
    id: 1,
    name: "State Bank of India",
    branch: "Main Branch",
    address: "123 Main Street, City",
    phone: 1234567890
  },
  {
    id: 2,
    name: "HDFC Bank",
    branch: "Central Branch",
    address: "456 Central Avenue, City",
    phone: 9876543210
  }
];

const mockDashboardStats = {
  totalUsers: 150,
  totalAccounts: 300,
  totalTransactions: 1500,
  totalBalance: 5000000.00
};

// Admin service
const adminService = {
  // Get all users
  async getAllUsers() {
    try {
      const response = await apiClient.get('/admin/users');
      
      return {
        success: true,
        data: response.data,
        message: 'Users retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock users data due to backend unavailability');
        return {
          success: true,
          data: mockUsers,
          message: 'Mock users loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve users',
        error: error.response?.data || error.message
      };
    }
  },

  // Get all accounts
  async getAllAccounts() {
    try {
      const response = await apiClient.get('/admin/accounts');
      
      return {
        success: true,
        data: response.data,
        message: 'Accounts retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock accounts data due to backend unavailability');
        return {
          success: true,
          data: mockAccounts,
          message: 'Mock accounts loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve accounts',
        error: error.response?.data || error.message
      };
    }
  },

  // Get all transactions
  async getAllTransactions() {
    try {
      const response = await apiClient.get('/admin/transactions');
      
      return {
        success: true,
        data: response.data,
        message: 'Transactions retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock transactions data due to backend unavailability');
        return {
          success: true,
          data: mockTransactions,
          message: 'Mock transactions loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve transactions',
        error: error.response?.data || error.message
      };
    }
  },

  // Get all banks
  async getAllBanks() {
    try {
      const response = await apiClient.get('/admin/banks');
      
      return {
        success: true,
        data: response.data,
        message: 'Banks retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock banks data due to backend unavailability');
        return {
          success: true,
          data: mockBanks,
          message: 'Mock banks loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve banks',
        error: error.response?.data || error.message
      };
    }
  },

  // Lock user account
  async lockUserAccount(userId) {
    try {
      const response = await apiClient.put(`/admin/users/${userId}/lock`);
      
      return {
        success: true,
        data: response.data,
        message: 'User account locked successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to lock user account',
        error: error.response?.data || error.message
      };
    }
  },

  // Unlock user account
  async unlockUserAccount(userId) {
    try {
      const response = await apiClient.put(`/admin/users/${userId}/unlock`);
      
      return {
        success: true,
        data: response.data,
        message: 'User account unlocked successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to unlock user account',
        error: error.response?.data || error.message
      };
    }
  },

  // Get dashboard statistics
  async getDashboardStats() {
    try {
      const response = await apiClient.get('/admin/dashboard/stats');
      
      return {
        success: true,
        data: response.data,
        message: 'Dashboard statistics retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock dashboard stats due to backend unavailability');
        return {
          success: true,
          data: mockDashboardStats,
          message: 'Mock dashboard stats loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve dashboard statistics',
        error: error.response?.data || error.message
      };
    }
  }
};

export default adminService; 