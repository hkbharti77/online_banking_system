import React, { createContext, useContext, useState, useCallback } from 'react';
import transactionService from '../api/transactionService';

// Create transaction context
const TransactionContext = createContext();

// Custom hook to use transaction context
export const useTransaction = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransaction must be used within a TransactionProvider');
  }
  return context;
};

// Transaction provider component
export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [accountBalances, setAccountBalances] = useState({});

  // Load user accounts
  const loadUserAccounts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await transactionService.getUserAccounts();
      
      if (result.success) {
        setAccounts(result.data.accounts || result.data || []);
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to load user accounts');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Load account balance
  const loadAccountBalance = useCallback(async (accountId) => {
    try {
      const result = await transactionService.getAccountBalance(accountId);
      
      if (result.success) {
        setAccountBalances(prev => ({
          ...prev,
          [accountId]: result.data.balance || result.data
        }));
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to load account balance');
      return null;
    }
  }, []);

  // Load transaction history
  const loadTransactionHistory = useCallback(async (accountId, filters = {}) => {
    setLoading(true);
    setError(null);

    try {
      const result = await transactionService.getTransactionHistory(accountId, filters);
      
      if (result.success) {
        // Handle both array response and nested transactions object
        const transactionList = Array.isArray(result.data) ? result.data : (result.data.transactions || result.data || []);
        setTransactions(transactionList);
        return transactionList;
      } else {
        setError(result.message);
        return [];
      }
    } catch (error) {
      setError('Failed to load transaction history');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Deposit money
  const depositMoney = useCallback(async (accountId, depositData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await transactionService.deposit(accountId, depositData);
      
      if (result.success) {
        // Refresh account balance
        await loadAccountBalance(accountId);
        
        // Add transaction to list
        setTransactions(prev => [result.data, ...prev]);
        
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Deposit failed');
      return null;
    } finally {
      setLoading(false);
    }
  }, [loadAccountBalance]);

  // Withdraw money
  const withdrawMoney = useCallback(async (accountId, withdrawData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await transactionService.withdraw(accountId, withdrawData);
      
      if (result.success) {
        // Refresh account balance
        await loadAccountBalance(accountId);
        
        // Add transaction to list
        setTransactions(prev => [result.data, ...prev]);
        
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Withdrawal failed');
      return null;
    } finally {
      setLoading(false);
    }
  }, [loadAccountBalance]);

  // Transfer money
  const transferMoney = useCallback(async (fromAccountId, transferData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await transactionService.transfer(fromAccountId, transferData);
      
      if (result.success) {
        // Refresh account balance for source account
        await loadAccountBalance(fromAccountId);
        
        // Add transaction to list
        setTransactions(prev => [result.data, ...prev]);
        
        return result;
      } else {
        setError(result.message);
        return result;
      }
    } catch (error) {
      setError('Transfer failed');
      return { success: false, message: 'Transfer failed' };
    } finally {
      setLoading(false);
    }
  }, [loadAccountBalance]);

  // Get transaction details
  const getTransactionDetails = useCallback(async (transactionId) => {
    try {
      const result = await transactionService.getTransactionDetails(transactionId);
      
      if (result.success) {
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to get transaction details');
      return null;
    }
  }, []);

  // Cancel transaction
  const cancelTransaction = useCallback(async (transactionId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await transactionService.cancelTransaction(transactionId);
      
      if (result.success) {
        // Update transaction in list
        setTransactions(prev => 
          prev.map(transaction => 
            transaction.transactionId === transactionId 
              ? { ...transaction, status: 'CANCELLED' }
              : transaction
          )
        );
        
        return result.data;
      } else {
        setError(result.message);
        return null;
      }
    } catch (error) {
      setError('Failed to cancel transaction');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get mini statement
  const getMiniStatement = useCallback(async (accountId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await transactionService.getMiniStatement(accountId);
      
      if (result.success) {
        const miniStatement = result.data;
        setTransactions(miniStatement);
        return miniStatement;
      } else {
        setError(result.message);
        return [];
      }
    } catch (error) {
      setError('Failed to load mini statement');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Clear transactions
  const clearTransactions = useCallback(() => {
    setTransactions([]);
  }, []);

  const value = {
    // State
    transactions,
    accounts,
    accountBalances,
    loading,
    error,
    
    // Actions
    loadUserAccounts,
    loadAccountBalance,
    loadTransactionHistory,
    depositMoney,
    withdrawMoney,
    transferMoney,
    getTransactionDetails,
    cancelTransaction,
    getMiniStatement,
    clearError,
    clearTransactions
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
};

export default TransactionContext; 