import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../partials/Header';
import Sidebar from '../partials/Sidebar';
import TransactionHistory from '../components/TransactionHistory';
import { useAccount } from '../context/AccountContext';

function TransactionHistoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState(null);
  const { accounts, getUserAccounts } = useAccount();
  const { accountId } = useParams();

  useEffect(() => {
    // Load user accounts if not already loaded
    if (accounts.length === 0) {
      getUserAccounts();
    }
  }, [accounts.length, getUserAccounts]);

  useEffect(() => {
    // Set selected account from URL params or first available account
    if (accountId) {
      setSelectedAccountId(accountId);
    } else if (accounts.length > 0) {
      setSelectedAccountId(accounts[0].id);
    }
  }, [accountId, accounts]);

  const handleAccountChange = (e) => {
    setSelectedAccountId(e.target.value);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto">

            {/* Page header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    Transaction History
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    View and manage your transaction history
                  </p>
                </div>
                <Link
                  to="/dashboard"
                  className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  Back to Dashboard
                </Link>
              </div>
            </div>

            {/* Account Selection */}
            {accounts.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 mb-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Select Account
                    </label>
                    <select
                      value={selectedAccountId || ''}
                      onChange={handleAccountChange}
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-sky-500 focus:border-sky-500 p-3"
                    >
                      {accounts.map((account) => (
                        <option key={account.id} value={account.id}>
                          {account.name} - {account.number}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button className="bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-sky-600 transition-colors">
                      Export
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Transaction History Component */}
            {selectedAccountId ? (
              <TransactionHistory accountId={selectedAccountId} />
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No account selected</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Please select an account to view transaction history.</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default TransactionHistoryPage; 