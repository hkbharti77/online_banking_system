import axios from 'axios';
import { API_CONFIG, AUTH_CONFIG } from '../config/config';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token (optional for health endpoints)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(AUTH_CONFIG.TOKEN_KEY);
    console.log('🔐 Health Service - Request interceptor - Token:', token ? 'Present' : 'Missing');
    console.log('🌐 Request URL:', `${config.baseURL}${config.url}`);
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('✅ Authorization header set');
    } else {
      console.log('ℹ️ No token required for health endpoints');
    }
    return config;
  },
  (error) => {
    console.error('❌ Health Service - Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ Health Service - API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Health Service - API Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      message: error.message
    });
    
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      console.warn('🌐 Network error - Backend server may be down');
    }
    
    return Promise.reject(error);
  }
);

// Mock data for development when backend is unavailable
const mockHealthData = {
  status: {
    status: "UP",
    timestamp: new Date().toISOString(),
    uptime: "0d 2h 30m 15s",
    version: "1.0.0",
    environment: "development"
  },
  system: {
    availableProcessors: 8,
    totalMemory: 100663296,
    freeMemory: 24129784,
    maxMemory: 2090860544,
    usedMemory: 76533512,
    memoryUsagePercentage: 3.66,
    timestamp: new Date().toISOString()
  },
  memory: {
    heapMemoryUsage: {
      init: 268435456,
      used: 76533512,
      committed: 268435456,
      max: 2090860544
    },
    nonHeapMemoryUsage: {
      init: 2555904,
      used: 1234567,
      committed: 2555904,
      max: -1
    },
    timestamp: new Date().toISOString()
  },
  cache: {
    status: "ACTIVE",
    stats: {
      hitCount: 150,
      missCount: 25,
      hitRate: 0.857
    },
    timestamp: new Date().toISOString()
  },
  metrics: {
    uptime: "0d 2h 30m 15s",
    memoryUsage: 3.66,
    cacheStatus: {
      hitCount: 150,
      missCount: 25,
      hitRate: 0.857
    },
    timestamp: new Date().toISOString()
  }
};

// Health service
const healthService = {
  // Get application health status
  async getHealthStatus() {
    try {
      const response = await apiClient.get('/health/status');
      
      return {
        success: true,
        data: response.data,
        message: 'Health status retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        console.log('🔄 Using mock health status due to backend unavailability');
        return {
          success: true,
          data: mockHealthData.status,
          message: 'Mock health status loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve health status',
        error: error.response?.data || error.message
      };
    }
  },

  // Get system information
  async getSystemInfo() {
    try {
      const response = await apiClient.get('/health/system');
      
      return {
        success: true,
        data: response.data,
        message: 'System information retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        console.log('🔄 Using mock system info due to backend unavailability');
        return {
          success: true,
          data: mockHealthData.system,
          message: 'Mock system info loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve system information',
        error: error.response?.data || error.message
      };
    }
  },

  // Get memory usage statistics
  async getMemoryUsage() {
    try {
      const response = await apiClient.get('/health/memory');
      
      return {
        success: true,
        data: response.data,
        message: 'Memory usage retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        console.log('🔄 Using mock memory usage due to backend unavailability');
        return {
          success: true,
          data: mockHealthData.memory,
          message: 'Mock memory usage loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve memory usage',
        error: error.response?.data || error.message
      };
    }
  },

  // Get cache service status
  async getCacheStatus() {
    try {
      const response = await apiClient.get('/health/cache');
      
      return {
        success: true,
        data: response.data,
        message: 'Cache status retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        console.log('🔄 Using mock cache status due to backend unavailability');
        return {
          success: true,
          data: mockHealthData.cache,
          message: 'Mock cache status loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve cache status',
        error: error.response?.data || error.message
      };
    }
  },

  // Get performance metrics
  async getPerformanceMetrics() {
    try {
      const response = await apiClient.get('/health/metrics');
      
      return {
        success: true,
        data: response.data,
        message: 'Performance metrics retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        console.log('🔄 Using mock performance metrics due to backend unavailability');
        return {
          success: true,
          data: mockHealthData.metrics,
          message: 'Mock performance metrics loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve performance metrics',
        error: error.response?.data || error.message
      };
    }
  },

  // Get all health information at once
  async getAllHealthInfo() {
    try {
      const [status, system, memory, cache, metrics] = await Promise.all([
        this.getHealthStatus(),
        this.getSystemInfo(),
        this.getMemoryUsage(),
        this.getCacheStatus(),
        this.getPerformanceMetrics()
      ]);

      return {
        success: true,
        data: {
          status: status.data,
          system: system.data,
          memory: memory.data,
          cache: cache.data,
          metrics: metrics.data
        },
        message: 'All health information retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve all health information',
        error: error.message
      };
    }
  }
};

export default healthService; 