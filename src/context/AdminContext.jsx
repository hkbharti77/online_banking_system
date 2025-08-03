import React, { createContext, useContext, useState, useCallback } from 'react';
import adminService from '../api/adminService';

// Create admin context
const AdminContext = createContext();

// Custom hook to use admin context
export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

// Admin provider component
export const AdminProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [banks, setBanks] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get all users
  const getAllUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await adminService.getAllUsers();
      
      if (result.success) {
        setUsers(result.data);
        return result.data;
      } else {
        setError(result.message);
        return [];
      }
    } catch (error) {
      setError('Failed to load users');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Get all accounts
  const getAllAccounts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await adminService.getAllAccounts();
      
      if (result.success) {
        setAccounts(result.data);
        return result.data;
      } else {
        setError(result.message);
        return [];
      }
    } catch (error) {
      setError('Failed to load accounts');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Get all transactions
  const getAllTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await adminService.getAllTransactions();
      
      if (result.success) {
        setTransactions(result.data);
        return result.data;
      } else {
        setError(result.message);
        return [];
      }
    } catch (error) {
      setError('Failed to load transactions');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Get all banks
  const getAllBanks = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await adminService.getAllBanks();
      
      if (result.success) {
        setBanks(result.data);
        return result.data;
      } else {
        setError(result.message);
        return [];
      }
    } catch (error) {
      setError('Failed to load banks');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Lock user account
  const lockUserAccount = useCallback(async (userId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await adminService.lockUserAccount(userId);
      
      if (result.success) {
        // Refresh users list
        await getAllUsers();
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to lock user account');
      return null;
    } finally {
      setLoading(false);
    }
  }, [getAllUsers]);

  // Unlock user account
  const unlockUserAccount = useCallback(async (userId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await adminService.unlockUserAccount(userId);
      
      if (result.success) {
        // Refresh users list
        await getAllUsers();
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to unlock user account');
      return null;
    } finally {
      setLoading(false);
    }
  }, [getAllUsers]);

  // Get dashboard statistics
  const getDashboardStats = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await adminService.getDashboardStats();
      
      if (result.success) {
        setDashboardStats(result.data);
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to load dashboard statistics');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Load all admin data
  const loadAllAdminData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      await Promise.all([
        getAllUsers(),
        getAllAccounts(),
        getAllTransactions(),
        getAllBanks(),
        getDashboardStats()
      ]);
    } catch (error) {
      setError('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  }, [getAllUsers, getAllAccounts, getAllTransactions, getAllBanks, getDashboardStats]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Clear all data
  const clearAllData = useCallback(() => {
    setUsers([]);
    setAccounts([]);
    setTransactions([]);
    setBanks([]);
    setDashboardStats(null);
    setError(null);
  }, []);

  const value = {
    // State
    users,
    accounts,
    transactions,
    banks,
    dashboardStats,
    loading,
    error,
    
    // Actions
    getAllUsers,
    getAllAccounts,
    getAllTransactions,
    getAllBanks,
    lockUserAccount,
    unlockUserAccount,
    getDashboardStats,
    loadAllAdminData,
    clearError,
    clearAllData
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export default AdminContext; 