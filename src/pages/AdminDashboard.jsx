import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../auth/AuthContext';
import Header from '../partials/Header';
import Sidebar from '../partials/Sidebar';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  
  const { user } = useAuth();
  const {
    users,
    accounts,
    transactions,
    banks,
    dashboardStats,
    loading,
    error,
    loadAllAdminData,
    lockUserAccount,
    unlockUserAccount,
    clearError
  } = useAdmin();

  useEffect(() => {
    loadAllAdminData();
  }, [loadAllAdminData]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const handleLockUser = async (userId) => {
    await lockUserAccount(userId);
  };

  const handleUnlockUser = async (userId) => {
    await unlockUserAccount(userId);
  };

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600">You don't have permission to access the admin dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto">
            
            {/* Page header */}
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Manage users, accounts, transactions, and view system statistics
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-red-800">{error}</span>
                  </div>
                  <button onClick={clearError} className="text-red-600 hover:text-red-800">✕</button>
                </div>
              </div>
            )}

            {/* Tab Navigation */}
            <div className="mb-6">
              <nav className="flex space-x-8">
                {[
                  { id: 'overview', name: 'Overview', icon: '📊' },
                  { id: 'users', name: 'Users', icon: '👥' },
                  { id: 'accounts', name: 'Accounts', icon: '🏦' },
                  { id: 'transactions', name: 'Transactions', icon: '💳' },
                  { id: 'banks', name: 'Banks', icon: '🏛️' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300'
                        : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500"></div>
                <span className="ml-3 text-gray-600 dark:text-gray-400">Loading admin data...</span>
              </div>
            )}

            {/* Content based on active tab */}
            {!loading && (
              <div>
                {/* Overview Tab */}
                {activeTab === 'overview' && dashboardStats && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                          <span className="text-2xl">👥</span>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.totalUsers}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center">
                        <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                          <span className="text-2xl">🏦</span>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Accounts</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.totalAccounts}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                          <span className="text-2xl">💳</span>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Transactions</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.totalTransactions}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center">
                        <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                          <span className="text-2xl">💰</span>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Balance</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(dashboardStats.totalBalance)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">User Management</h2>
                    </div>
                    <div className="p-6">
                      <div className="space-y-4">
                        {users.map((user) => (
                          <div key={user.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h3 className="font-medium text-gray-900 dark:text-white">{user.name}</h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                              <p className="text-xs text-gray-400 dark:text-gray-500">Role: {user.role}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                user.accountNonLocked 
                                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                  : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                              }`}>
                                {user.accountNonLocked ? 'Active' : 'Locked'}
                              </span>
                              {user.accountNonLocked ? (
                                <button
                                  onClick={() => handleLockUser(user.id)}
                                  className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                                >
                                  Lock
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleUnlockUser(user.id)}
                                  className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                                >
                                  Unlock
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Accounts Tab */}
                {activeTab === 'accounts' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Account Management</h2>
                    </div>
                    <div className="p-6">
                      <div className="space-y-4">
                        {accounts.map((account) => (
                          <div key={account.accountid} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h3 className="font-medium text-gray-900 dark:text-white">Account #{account.accountNumber}</h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Holder: {account.user.name}</p>
                              <p className="text-xs text-gray-400 dark:text-gray-500">Type: {account.accountType}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(account.balance)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Transactions Tab */}
                {activeTab === 'transactions' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Transaction History</h2>
                    </div>
                    <div className="p-6">
                      <div className="space-y-4">
                        {transactions.map((transaction) => (
                          <div key={transaction.transactionId} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h3 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Ref: {transaction.referenceNumber}</p>
                              <p className="text-xs text-gray-400 dark:text-gray-500">Type: {transaction.transactionType}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(transaction.amount)}</p>
                              <p className="text-xs text-gray-400 dark:text-gray-500">{formatDate(transaction.timestamp)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Banks Tab */}
                {activeTab === 'banks' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Bank Management</h2>
                    </div>
                    <div className="p-6">
                      <div className="space-y-4">
                        {banks.map((bank) => (
                          <div key={bank.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <h3 className="font-medium text-gray-900 dark:text-white">{bank.name}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Branch: {bank.branch}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Address: {bank.address}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Phone: {bank.phone}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard; 