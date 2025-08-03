import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../partials/Header';
import Sidebar from '../../partials/Sidebar';
import { useTransaction } from '../../context/TransactionContext';
import { useAuth } from '../../auth/AuthContext';
import DepositForm from '../../components/DepositForm';
import WithdrawForm from '../../components/WithdrawForm';
import CreateAccountForm from '../../components/CreateAccountForm';
import TransactionHistory from '../../components/TransactionHistory';

// Import dashboard cards
import DashboardCard04 from '../../partials/dashboard/DashboardCard04';
import DashboardCard05 from '../../partials/dashboard/DashboardCard05';
import DashboardCard06 from '../../partials/dashboard/DashboardCard06';
import DashboardCard07 from '../../partials/dashboard/DashboardCard07';
import DashboardCard08 from '../../partials/dashboard/DashboardCard08';
import DashboardCard09 from '../../partials/dashboard/DashboardCard09';
import DashboardCard10 from '../../partials/dashboard/DashboardCard10';
import DashboardCard11 from '../../partials/dashboard/DashboardCard11';
import DashboardCard12 from '../../partials/dashboard/DashboardCard12';
import DashboardCard13 from '../../partials/dashboard/DashboardCard13';

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDepositForm, setShowDepositForm] = useState(false);
  const [showWithdrawForm, setShowWithdrawForm] = useState(false);
  const [showCreateAccountForm, setShowCreateAccountForm] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState(null);
  const [notification, setNotification] = useState(null);
  
  // Get auth and transaction context
  const { user: authUser } = useAuth();
  const { 
    accounts, 
    accountBalances, 
    transactions, 
    loading, 
    error,
    loadUserAccounts, 
    loadAccountBalance, 
    loadTransactionHistory,
    depositMoney,
    withdrawMoney 
  } = useTransaction();

  // Use auth user or fallback to mock data
  const user = authUser || {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@securebank.in',
    avatar: '/src/images/user-avatar-32.png',
    customerId: 'CUST123456789',
    accountType: 'Premium'
  };
  // Load user accounts and transaction data on component mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        await loadUserAccounts();
        // Load transaction history for the first account if available
        if (accounts.length > 0) {
          await loadTransactionHistory(accounts[0].id);
        }
      } catch (error) {
        console.error('Failed to load initial data:', error);
      }
    };

    initializeData();
  }, [loadUserAccounts, loadTransactionHistory, accounts.length]);

  // Handle deposit success
  const handleDepositSuccess = async (depositData) => {
    console.log('Deposit successful:', depositData);
    setShowDepositForm(false);
    setNotification({
      type: 'success',
      message: `Successfully deposited ${formatCurrency(depositData.amount)}`
    });
    // Refresh account balance and transaction history
    if (selectedAccountId) {
      await loadAccountBalance(selectedAccountId);
      await loadTransactionHistory(selectedAccountId);
    }
    // Clear notification after 5 seconds
    setTimeout(() => setNotification(null), 5000);
  };

  // Handle deposit error
  const handleDepositError = (error) => {
    console.error('Deposit failed:', error);
  };

  // Handle withdrawal success
  const handleWithdrawSuccess = async (withdrawData) => {
    console.log('Withdrawal successful:', withdrawData);
    setShowWithdrawForm(false);
    setNotification({
      type: 'success',
      message: `Successfully withdrew ${formatCurrency(withdrawData.amount)}`
    });
    // Refresh account balance and transaction history
    if (selectedAccountId) {
      await loadAccountBalance(selectedAccountId);
      await loadTransactionHistory(selectedAccountId);
    }
    // Clear notification after 5 seconds
    setTimeout(() => setNotification(null), 5000);
  };

  // Handle withdrawal error
  const handleWithdrawError = (error) => {
    console.error('Withdrawal failed:', error);
  };

  // Handle account creation success
  const handleCreateAccountSuccess = async (accountData) => {
    console.log('Account created successfully:', accountData);
    setShowCreateAccountForm(false);
    setNotification({
      type: 'success',
      message: `Successfully created ${accountData.accountType} account #${accountData.accountNumber}`
    });
    // Refresh user accounts
    await loadUserAccounts();
    // Clear notification after 5 seconds
    setTimeout(() => setNotification(null), 5000);
  };

  // Handle account creation error
  const handleCreateAccountError = (error) => {
    console.error('Account creation failed:', error);
  };

  // Use real accounts from context
  const displayAccounts = accounts;

  // Use real transactions from context, take first 5 for recent transactions
  const recentTransactions = transactions.slice(0, 5).map(transaction => ({
    id: transaction.transactionId,
    type: transaction.transactionType === 'WITHDRAWAL' ? 'debit' : 'credit',
    amount: transaction.transactionType === 'WITHDRAWAL' ? -transaction.amount : transaction.amount,
    description: transaction.description,
    date: new Date(transaction.timestamp).toISOString().split('T')[0],
    category: transaction.transactionType,
    status: transaction.status.toLowerCase(),
    referenceNumber: transaction.referenceNumber
  }));
  // Generate dynamic notifications based on real data
  const notifications = [
    // Account-related notifications
    ...(accounts.length > 0 ? [{
      id: 1,
      type: 'success',
      title: 'Accounts Loaded',
      message: `Successfully loaded ${accounts.length} account(s)`,
      time: 'Just now',
      read: true
    }] : []),
    // Transaction-related notifications
    ...(transactions.length > 0 ? [{
      id: 2,
      type: 'info',
      title: 'Recent Transactions',
      message: `You have ${transactions.length} recent transactions`,
      time: 'Just now',
      read: true
    }] : []),
    // Balance-related notifications
    ...(Object.keys(accountBalances).length > 0 ? [{
      id: 3,
      type: 'info',
      title: 'Account Balances',
      message: 'Account balances have been updated',
      time: 'Just now',
      read: true
    }] : []),
    // Error notifications
    ...(error ? [{
      id: 4,
      type: 'warning',
      title: 'Data Loading Issue',
      message: error,
      time: 'Just now',
      read: false
    }] : [])
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getTotalBalance = () => {
    return displayAccounts.reduce((total, account) => {
      const balance = accountBalances[account.id] || account.balance || 0;
      return total + balance;
    }, 0);
  };

  const getQuickActions = () => [
    {
      id: 1,
      title: 'Transfer Money',
      icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
      color: 'bg-sky-500',
      link: '/transfer'
    },
    {
      id: 2,
      title: 'Pay Bills',
      icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      color: 'bg-green-500',
      link: '/pay-bills'
    },
    {
      id: 3,
      title: 'Fixed Deposit',
      icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
      color: 'bg-violet-500',
      link: '/fixed-deposit'
    },
    {
      id: 4,
      title: 'Apply for Loan',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1',
      color: 'bg-orange-500',
      link: '/loans'
    },
    {
      id: 5,
      title: 'Recharge',
      icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
      color: 'bg-purple-500',
      link: '/recharge'
    },
    {
      id: 6,
      title: 'Book FD',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      color: 'bg-yellow-500',
      link: '/book-fd'
    }
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Content area */}
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        {/* Header */}
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Main content */}
        <main className="flex-1">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            
            {/* Loading State */}
            {loading && (
              <div className="mb-8 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600"></div>
                <span className="ml-2 text-gray-600">Loading account data...</span>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="mb-8 bg-red-50 border border-red-200 rounded-md p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Success Notification */}
            {notification && (
              <div className="mb-8 bg-green-50 border border-green-200 rounded-md p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-green-800">{notification.message}</p>
                  </div>
                  <div className="ml-auto pl-3">
                    <button
                      onClick={() => setNotification(null)}
                      className="text-green-400 hover:text-green-600"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Welcome Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {getGreeting()}, {user.name.split(' ')[0]}! 👋
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Welcome back to your SecureBank India dashboard
                  </p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Customer ID: {user.customerId}
                    </span>
                    <span className="text-sm text-sky-600 dark:text-sky-400 font-medium">
                      {user.accountType} Customer
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Balance</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {formatCurrency(getTotalBalance())}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-violet-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setShowCreateAccountForm(true)}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200 flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Create New Account</span>
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {getQuickActions().map((action) => (
                  <Link
                    key={action.id}
                    to={action.link}
                    className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={action.icon} />
                  </svg>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{action.title}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Account Cards */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Accounts</h2>
              {loading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600"></div>
                  <span className="ml-2 text-gray-600">Loading accounts...</span>
                </div>
              ) : displayAccounts.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No accounts found</h3>
                  <p className="mt-1 text-sm text-gray-500">Create your first account to get started.</p>
                  <button
                    onClick={() => setShowCreateAccountForm(true)}
                    className="mt-4 bg-sky-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-sky-700 transition-colors"
                  >
                    Create Account
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {displayAccounts.map((account) => (
                  <div key={account.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{account.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{account.number}</p>
                        {account.ifsc && (
                          <p className="text-xs text-gray-400 dark:text-gray-500">IFSC: {account.ifsc}</p>
                        )}
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        account.status === 'active' ? 'bg-green-500' : 'bg-red-500'
                      }`}></div>
                    </div>
                    <div className="mb-4">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {formatCurrency(accountBalances[account.id] || account.balance || 0)}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                        {account.type === 'fixed-deposit' ? 'Fixed Deposit' : 
                         account.type === 'current' ? 'Current Account' : 
                         account.type === 'savings' ? 'Savings Account' : 
                         account.type === 'credit' ? 'Credit Card' : account.type}
                      </p>
                      {account.interestRate && (
                        <p className="text-sm text-green-600 dark:text-green-400">Interest: {account.interestRate}</p>
                      )}
                      {account.dueDate && (
                        <p className="text-sm text-red-600 dark:text-red-400">Due: {account.dueDate}</p>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setSelectedAccountId(account.id);
                          setShowDepositForm(true);
                        }}
                        className="flex-1 bg-green-600 text-white py-2 px-3 rounded-md text-sm font-medium hover:bg-green-700 transition-colors"
                      >
                        Deposit
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAccountId(account.id);
                          setShowWithdrawForm(true);
                        }}
                        className="flex-1 bg-red-600 text-white py-2 px-3 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                      >
                        Withdraw
                      </button>
                      <Link to={`/account/${account.id}`} className="flex-1 bg-sky-500 text-white py-2 px-3 rounded-md text-sm font-medium hover:bg-sky-600 transition-colors text-center">
                        Details
                      </Link>
                    </div>
                    <div className="mt-2">
                      <Link to="/transfer" className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-3 rounded-md text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-center block">
                        {account.type === 'credit' ? 'Pay Bill' : 'Transfer'}
                      </Link>
                    </div>
                  </div>
                ))}
                </div>
              )}
            </div>

            {/* Deposit Form Section */}
            {showDepositForm && selectedAccountId && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Deposit Money</h2>
                  <button
                    onClick={() => setShowDepositForm(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <DepositForm
                  accountId={selectedAccountId}
                  onSuccess={handleDepositSuccess}
                  onError={handleDepositError}
                />
              </div>
            )}

            {/* Withdraw Form Section */}
            {showWithdrawForm && selectedAccountId && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Withdraw Money</h2>
                  <button
                    onClick={() => setShowWithdrawForm(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <WithdrawForm
                  accountId={selectedAccountId}
                  currentBalance={accountBalances[selectedAccountId] || displayAccounts.find(acc => acc.id === selectedAccountId)?.balance || 0}
                  onSuccess={handleWithdrawSuccess}
                  onError={handleWithdrawError}
                />
              </div>
            )}

            {/* Create Account Form Section */}
            {showCreateAccountForm && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Create New Account</h2>
                  <button
                    onClick={() => setShowCreateAccountForm(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <CreateAccountForm
                  onSuccess={handleCreateAccountSuccess}
                  onError={handleCreateAccountError}
                />
              </div>
            )}

            {/* Transaction History Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Transaction History</h2>
                {displayAccounts.length > 0 && (
                  <select
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    onChange={(e) => {
                      const accountId = e.target.value;
                      if (accountId) {
                        loadTransactionHistory(accountId);
                      }
                    }}
                  >
                    <option value="">Select Account</option>
                    {displayAccounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.name} - {account.number}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <TransactionHistory 
                accountId={selectedAccountId || (displayAccounts.length > 0 ? displayAccounts[0].id : null)}
                className="mb-6"
              />
            </div>

            {/* Recent Transactions */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h2>
                <Link to="/transactions" className="text-sky-600 hover:text-sky-700 text-sm font-medium">
                  View All
                </Link>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="p-6">
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            transaction.type === 'credit' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'
                          }`}>
                            <svg className={`w-5 h-5 ${
                              transaction.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
                                transaction.type === 'credit' 
                                  ? 'M7 11l5-5m0 0l5 5m-5-5v12' 
                                  : 'M17 13l-5 5m0 0l-5-5m5 5V6'
                              } />
                            </svg>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.category}</p>
                            {transaction.upiId && (
                              <p className="text-xs text-sky-600 dark:text-sky-400">UPI: {transaction.upiId}</p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${
                            transaction.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                          }`}>
                            {transaction.type === 'credit' ? '+' : ''}{formatCurrency(transaction.amount)}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              </div>

            {/* Notifications */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Notifications</h2>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`bg-white dark:bg-gray-800 rounded-lg p-4 border-l-4 ${
                    notification.type === 'info' ? 'border-sky-500' :
                    notification.type === 'success' ? 'border-green-500' :
                    notification.type === 'warning' ? 'border-yellow-500' : 'border-red-500'
                  } ${!notification.read ? 'ring-2 ring-sky-100 dark:ring-sky-900' : ''}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">{notification.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{notification.message}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">{notification.time}</p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-sky-500 rounded-full ml-4"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard Cards Grid */}
            <div className="grid grid-cols-12 gap-6">
              {/* Bar chart (Direct vs Indirect) */}
              <DashboardCard04 />
              {/* Line chart (Real Time Value) */}
              <DashboardCard05 />
              {/* Doughnut chart (Top Countries) */}
              <DashboardCard06 />
              {/* Table (Top Channels) */}
              <DashboardCard07 />
              {/* Line chart (Sales Over Time) */}
              <DashboardCard08 />
              {/* Stacked bar chart (Sales VS Refunds) */}
              <DashboardCard09 />
              {/* Card (Customers) */}
              <DashboardCard10 />
              {/* Card (Charts) */}
              <DashboardCard11 />
              {/* Card (Recent Activity) */}
              <DashboardCard12 />
              {/* Card (Income/Expenses) */}
              <DashboardCard13 />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
