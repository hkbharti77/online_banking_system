import React, { createContext, useContext, useState, useCallback } from 'react';
import accountService from '../api/accountService';

// Create account context
const AccountContext = createContext();

// Custom hook to use account context
export const useAccount = () => {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error('useAccount must be used within an AccountProvider');
  }
  return context;
};

// Account provider component
export const AccountProvider = ({ children }) => {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Find account by number
  const findAccountByNumber = useCallback(async (accountNumber) => {
    setLoading(true);
    setError(null);

    try {
      const result = await accountService.findAccountByNumber(accountNumber);
      
      if (result.success) {
        setSelectedAccount(result.data);
        return result.data;
      } else {
        setError(result.message);
        setSelectedAccount(null);
        return null;
      }
    } catch (error) {
      setError('Failed to find account');
      setSelectedAccount(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get account details by ID
  const getAccountDetails = useCallback(async (accountId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await accountService.getAccountDetails(accountId);
      
      if (result.success) {
        setSelectedAccount(result.data);
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to get account details');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get account balance
  const getAccountBalance = useCallback(async (accountId) => {
    try {
      const result = await accountService.getAccountBalance(accountId);
      
      if (result.success) {
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to get account balance');
      return null;
    }
  }, []);

  // Get user accounts
  const getUserAccounts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await accountService.getUserAccounts();
      
      if (result.success) {
        const accountList = result.data.accounts || result.data || [];
        setAccounts(accountList);
        return accountList;
      } else {
        setError(result.message);
        return [];
      }
    } catch (error) {
      setError('Failed to load user accounts');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new account
  const createAccount = useCallback(async (accountData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await accountService.createAccount(accountData);
      
      if (result.success) {
        // Refresh accounts list
        await getUserAccounts();
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to create account');
      return null;
    } finally {
      setLoading(false);
    }
  }, [getUserAccounts]);

  // Update account
  const updateAccount = useCallback(async (accountId, accountData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await accountService.updateAccount(accountId, accountData);
      
      if (result.success) {
        // Refresh accounts list
        await getUserAccounts();
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to update account');
      return null;
    } finally {
      setLoading(false);
    }
  }, [getUserAccounts]);

  // Close account
  const closeAccount = useCallback(async (accountId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await accountService.closeAccount(accountId);
      
      if (result.success) {
        // Refresh accounts list
        await getUserAccounts();
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to close account');
      return null;
    } finally {
      setLoading(false);
    }
  }, [getUserAccounts]);

  // Clear selected account
  const clearSelectedAccount = useCallback(() => {
    setSelectedAccount(null);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    // State
    accounts,
    selectedAccount,
    loading,
    error,
    
    // Actions
    findAccountByNumber,
    getAccountDetails,
    getAccountBalance,
    getUserAccounts,
    createAccount,
    updateAccount,
    closeAccount,
    clearSelectedAccount,
    clearError
  };

  return (
    <AccountContext.Provider value={value}>
      {children}
    </AccountContext.Provider>
  );
};

export default AccountContext; 