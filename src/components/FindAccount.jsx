import React, { useState } from 'react';
import { useAccount } from '../context/AccountContext';

const FindAccount = ({ className = '' }) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [showResults, setShowResults] = useState(false);
  
  const { findAccountByNumber, selectedAccount, loading, error, clearError } = useAccount();

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!accountNumber.trim()) {
      return;
    }

    clearError();
    const result = await findAccountByNumber(accountNumber.trim());
    
    if (result) {
      setShowResults(true);
    }
  };

  const handleClear = () => {
    setAccountNumber('');
    setShowResults(false);
    clearError();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 ${className}`}>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Find Account by Number</h3>
        
        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex space-x-3">
            <div className="flex-1">
              <label htmlFor="accountNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Account Number
              </label>
              <input
                type="text"
                id="accountNumber"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Enter account number"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 dark:bg-gray-700 dark:text-white"
                disabled={loading}
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading || !accountNumber.trim()}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <svg className="w-4 h-4 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-red-800 text-sm">{error}</span>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500"></div>
            <span className="ml-2 text-gray-600 dark:text-gray-400">Searching for account...</span>
          </div>
        )}

        {/* Search Results */}
        {showResults && selectedAccount && !loading && (
          <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-gray-900 dark:text-white">Account Details</h4>
              <button
                onClick={handleClear}
                className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                Clear
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Account Information */}
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Account ID:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedAccount.accountid}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Account Number:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedAccount.accountNumber}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Account Type:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedAccount.accountType}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Balance:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(selectedAccount.balance)}</p>
                </div>
              </div>

              {/* User Information */}
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Account Holder:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedAccount.user.name}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Email:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedAccount.user.email}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Bank:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedAccount.bank.name}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Branch:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedAccount.bank.branch}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex space-x-3">
              <button className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-lg transition-colors">
                View Transactions
              </button>
              <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors">
                Transfer Money
              </button>
            </div>
          </div>
        )}

        {/* No Results */}
        {showResults && !selectedAccount && !loading && !error && (
          <div className="text-center py-8">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-gray-500 dark:text-gray-400">No account found with this number</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FindAccount; 