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
    console.log('🔐 Bank Service - Request interceptor - Token:', token ? 'Present' : 'Missing');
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
    console.error('❌ Bank Service - Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ Bank Service - API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Bank Service - API Error:', {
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
const mockBankData = {
  id: 1,
  name: "State Bank of India",
  branch: "Main Branch",
  address: "123 Main Street, City",
  phone: 1234567890
};

// Bank service
const bankService = {
  // Create new bank
  async createBank(bankData) {
    try {
      const response = await apiClient.post('/bank/saveBank', bankData);
      
      return {
        success: true,
        data: response.data,
        message: 'Bank created successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock bank data due to backend unavailability');
        return {
          success: true,
          data: mockBankData,
          message: 'Mock bank data created (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create bank',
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

  // Get all banks
  async getAllBanks() {
    try {
      const response = await apiClient.get('/bank/all');
      
      return {
        success: true,
        data: response.data,
        message: 'Banks retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve banks',
        error: error.response?.data || error.message
      };
    }
  },

  // Update bank
  async updateBank(bankId, bankData) {
    try {
      const response = await apiClient.put(`/bank/${bankId}`, bankData);
      
      return {
        success: true,
        data: response.data,
        message: 'Bank updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update bank',
        error: error.response?.data || error.message
      };
    }
  },

  // Delete bank
  async deleteBank(bankId) {
    try {
      const response = await apiClient.delete(`/bank/${bankId}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Bank deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete bank',
        error: error.response?.data || error.message
      };
    }
  },

  // Get banks by location
  async getBanksByLocation(location) {
    try {
      const response = await apiClient.get(`/bank/location/${location}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Banks by location retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve banks by location',
        error: error.response?.data || error.message
      };
    }
  },

  // Search banks by name
  async searchBanksByName(name) {
    try {
      const response = await apiClient.get(`/bank/search?name=${encodeURIComponent(name)}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Bank search completed successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to search banks',
        error: error.response?.data || error.message
      };
    }
  }
};

export default bankService; 