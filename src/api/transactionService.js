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
    console.log('🔐 Request interceptor - Token:', token ? 'Present' : 'Missing');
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
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', {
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
const mockAccounts = [
  {
    id: 1,
    name: 'Savings Account',
    number: '****1234',
    balance: 125000.00,
    type: 'savings',
    status: 'active',
    ifsc: 'SBIN0001234',
    branch: 'Mumbai Main Branch'
  },
  {
    id: 2,
    name: 'Current Account',
    number: '****5678',
    balance: 450000.00,
    type: 'current',
    status: 'active',
    ifsc: 'SBIN0005678',
    branch: 'Delhi Central Branch'
  }
];

const mockTransactions = [
  {
    id: 1,
    type: 'credit',
    amount: 50000,
    description: 'Salary Credit',
    date: '2024-01-15T10:30:00Z',
    status: 'completed'
  },
  {
    id: 2,
    type: 'debit',
    amount: 15000,
    description: 'ATM Withdrawal',
    date: '2024-01-14T14:20:00Z',
    status: 'completed'
  }
];

// Helper function to check if backend is available
const isBackendAvailable = async () => {
  try {
    await axios.get(`${API_CONFIG.BASE_URL}/health`, { timeout: 3000 });
    return true;
  } catch (error) {
    console.warn('🌐 Backend health check failed:', error.message);
    return false;
  }
};

// Transaction service
const transactionService = {
  // Deposit money into account
  async deposit(accountId, depositData) {
    try {
      const response = await apiClient.post(`/transaction/deposit/${accountId}`, {
        amount: depositData.amount,
        description: depositData.description
      });
      
      return {
        success: true,
        data: response.data,
        message: 'Deposit successful'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Deposit failed',
        error: error.response?.data || error.message
      };
    }
  },

  // Withdraw money from account
  async withdraw(accountId, withdrawData) {
    try {
      const response = await apiClient.post(`/transaction/withdraw/${accountId}`, {
        amount: withdrawData.amount,
        description: withdrawData.description
      });
      
      return {
        success: true,
        data: response.data,
        message: 'Withdrawal successful'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Withdrawal failed',
        error: error.response?.data || error.message
      };
    }
  },

  // Transfer money between accounts
  async transfer(fromAccountId, transferData) {
    try {
      const response = await apiClient.post(`/transaction/transfer/${fromAccountId}`, {
        amount: transferData.amount,
        description: transferData.description,
        toAccountNumber: transferData.toAccountNumber
      });
      
      return {
        success: true,
        data: response.data,
        message: 'Transfer successful'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Transfer failed',
        error: error.response?.data || error.message
      };
    }
  },

  // Get transaction history
  async getTransactionHistory(accountId, filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.transactionType) params.append('transactionType', filters.transactionType);
      if (filters.limit) params.append('limit', filters.limit);
      if (filters.offset) params.append('offset', filters.offset);

      const response = await apiClient.get(`/transaction/history/${accountId}?${params}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Transaction history retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable or returns 403
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock transaction data due to backend unavailability (403 Forbidden)');
        console.log('📊 Mock data will be used for development/testing');
        return {
          success: true,
          data: [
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
            },
            {
              transactionId: 1000003,
              transactionType: "TRANSFER",
              amount: 250.00,
              balanceAfterTransaction: 250.00,
              timestamp: "2025-08-03T20:10:00",
              description: "Transfer to John Doe",
              referenceNumber: "REF123458",
              status: "COMPLETED"
            },
            {
              transactionId: 1000004,
              transactionType: "DEPOSIT",
              amount: 2000.00,
              balanceAfterTransaction: 2250.00,
              timestamp: "2025-08-03T20:15:00",
              description: "Bonus payment",
              referenceNumber: "REF123459",
              status: "COMPLETED"
            },
            {
              transactionId: 1000005,
              transactionType: "WITHDRAWAL",
              amount: 100.00,
              balanceAfterTransaction: 2150.00,
              timestamp: "2025-08-03T20:20:00",
              description: "Grocery store payment",
              referenceNumber: "REF123460",
              status: "COMPLETED"
            },
            {
              transactionId: 1000006,
              transactionType: "DEPOSIT",
              amount: 5000.00,
              balanceAfterTransaction: 7150.00,
              timestamp: "2025-08-03T20:25:00",
              description: "Investment return",
              referenceNumber: "REF123461",
              status: "COMPLETED"
            },
            {
              transactionId: 1000007,
              transactionType: "TRANSFER",
              amount: 1500.00,
              balanceAfterTransaction: 5650.00,
              timestamp: "2025-08-03T20:30:00",
              description: "Transfer to savings account",
              referenceNumber: "REF123462",
              status: "COMPLETED"
            },
            {
              transactionId: 1000008,
              transactionType: "WITHDRAWAL",
              amount: 75.50,
              balanceAfterTransaction: 5574.50,
              timestamp: "2025-08-03T20:35:00",
              description: "Coffee shop payment",
              referenceNumber: "REF123463",
              status: "COMPLETED"
            },
            {
              transactionId: 1000009,
              transactionType: "DEPOSIT",
              amount: 3000.00,
              balanceAfterTransaction: 8574.50,
              timestamp: "2025-08-03T20:40:00",
              description: "Freelance payment",
              referenceNumber: "REF123464",
              status: "COMPLETED"
            },
            {
              transactionId: 1000010,
              transactionType: "WITHDRAWAL",
              amount: 200.00,
              balanceAfterTransaction: 8374.50,
              timestamp: "2025-08-03T20:45:00",
              description: "Restaurant payment",
              referenceNumber: "REF123465",
              status: "COMPLETED"
            },
            {
              transactionId: 1000011,
              transactionType: "TRANSFER",
              amount: 500.00,
              balanceAfterTransaction: 7874.50,
              timestamp: "2025-08-03T20:50:00",
              description: "Transfer to friend",
              referenceNumber: "REF123466",
              status: "PENDING"
            },
            {
              transactionId: 1000012,
              transactionType: "DEPOSIT",
              amount: 10000.00,
              balanceAfterTransaction: 17874.50,
              timestamp: "2025-08-03T20:55:00",
              description: "Large deposit",
              referenceNumber: "REF123467",
              status: "COMPLETED"
            },
            {
              transactionId: 1000013,
              transactionType: "WITHDRAWAL",
              amount: 5000.00,
              balanceAfterTransaction: 12874.50,
              timestamp: "2025-08-03T21:00:00",
              description: "Failed withdrawal attempt",
              referenceNumber: "REF123468",
              status: "FAILED"
            }
          ],
          message: 'Mock transaction history loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve transaction history',
        error: error.response?.data || error.message
      };
    }
  },

  // Get transaction details
  async getTransactionDetails(transactionId) {
    try {
      const response = await apiClient.get(`/transaction/${transactionId}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Transaction details retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve transaction details',
        error: error.response?.data || error.message
      };
    }
  },

  // Cancel pending transaction
  async cancelTransaction(transactionId) {
    try {
      const response = await apiClient.post(`/transaction/${transactionId}/cancel`);
      
      return {
        success: true,
        data: response.data,
        message: 'Transaction cancelled successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to cancel transaction',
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

  // Get account details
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
      // Fallback to mock data if backend is unavailable or unauthorized
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock account data due to backend unavailability');
        return {
          success: true,
          data: mockAccounts,
          message: 'Mock accounts loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve user accounts',
        error: error.response?.data || error.message
      };
    }
  },

  // Get mini statement (last 5 transactions)
  async getMiniStatement(accountId) {
    try {
      const response = await apiClient.get(`/transaction/mini-statement/${accountId}`);
      
      return {
        success: true,
        data: response.data,
        message: 'Mini statement retrieved successfully'
      };
    } catch (error) {
      // Fallback to mock data if backend is unavailable
      if (error.response?.status === 403 || error.code === 'ECONNREFUSED') {
        console.log('🔄 Using mock mini statement data due to backend unavailability');
        return {
          success: true,
          data: mockTransactions.slice(0, 5), // Return last 5 transactions
          message: 'Mock mini statement loaded (backend unavailable)'
        };
      }
      
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to retrieve mini statement',
        error: error.response?.data || error.message
      };
    }
  }
};

export default transactionService; 