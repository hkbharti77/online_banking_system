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
    console.log('🔐 Account Service - Request interceptor - Token:', token ? 'Present' : 'Missing');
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
    console.error('❌ Account Service - Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ Account Service - API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Account Service - API Error:', {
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
const mockAccountData = {
  accountid: 1,
  accountNumber: 123456789,
  accountType: "Savings",
  balance: 1000.00,
  user: {
    id: 10,
    name: "John Doe",
    email: "john@example.com"
  },
  bank: {
    id: 1,
    name: "State Bank of India",
    branch: "Main Branch"
  }
};

// Account service
const accountService = {
  // Find account by account number
  async findAccountByNumber(accountNumber) {
    try {
      const response = await apiClient.get(`/account/findAccount/${accountNumber}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Account found successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock account data due to backend unavailability');
        return {
          success: true,
          data: mockAccountData,
          message: 'Mock account data loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to find account',
        error: error.response?.data || error.message
      };
    }
  },

  // Get account details by ID
  async getAccountDetails(accountId) {
    try {
      const response = await apiClient.get(`/account/${accountId}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Account details retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve account details',
        error: error.response?.data || error.message
      };
    }
  },

  // Get account balance
  async getAccountBalance(accountId) {
    try {
      const response = await apiClient.get(`/account/${accountId}/balance`);
      
      return {
        success: true,
        data: response.data,
        message: 'Account balance retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve account balance',
        error: error.response?.data || error.message
      };
    }
  },

  // Get user accounts
  async getUserAccounts() {
    try {
      const response = await apiClient.get('/account/user-accounts');
      
      return {
        success: true,
        data: response.data,
        message: 'User accounts retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve user accounts',
        error: error.response?.data || error.message
      };
    }
  },

  // Create new account
  async createAccount(accountData) {
    try {
      const response = await apiClient.post('/account/create', accountData);
      
      return {
        success: true,
        data: response.data,
        message: 'Account created successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create account',
        error: error.response?.data || error.message
      };
    }
  },

  // Update account details
  async updateAccount(accountId, accountData) {
    try {
      const response = await apiClient.put(`/account/${accountId}`, accountData);
      
      return {
        success: true,
        data: response.data,
        message: 'Account updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update account',
        error: error.response?.data || error.message
      };
    }
  },

  // Close account
  async closeAccount(accountId) {
    try {
      const response = await apiClient.delete(`/account/${accountId}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Account closed successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to close account',
        error: error.response?.data || error.message
      };
    }
  },

  // Get bank by ID
  async getBankById(bankId) {
    try {
      const response = await apiClient.get(`/bank/getBankById/${bankId}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Bank details retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve bank details',
        error: error.response?.data || error.message
      };
    }
  },

  // Create debit card
  async createDebitCard(accountId, cardData) {
    try {
      const response = await apiClient.post(`/debitcard/savedCard/${accountId}`, cardData);
      
      return {
        success: true,
        data: response.data,
        message: 'Debit card created successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create debit card',
        error: error.response?.data || error.message
      };
    }
  },

  // Create new user
  async createUser(userData) {
    try {
      const response = await apiClient.post('/user/saveUser', userData);
      
      return {
        success: true,
        data: response.data,
        message: 'User created successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create user',
        error: error.response?.data || error.message
      };
    }
  }
};

export default accountService; 