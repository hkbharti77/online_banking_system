import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../partials/Header';
import Sidebar from '../partials/Sidebar';
import { useTransaction } from '../context/TransactionContext';
import { useAuth } from '../auth/AuthContext';

function TransferMoney() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [fromAccountId, setFromAccountId] = useState('');
  const [toAccountNumber, setToAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();
  const { user } = useAuth();
  const { accounts, transferMoney, loading } = useTransaction();

  // Set default account if available
  useEffect(() => {
    if (accounts && accounts.length > 0 && !fromAccountId) {
      setFromAccountId(accounts[0].id.toString());
    }
  }, [accounts, fromAccountId]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const validateForm = () => {
    if (!fromAccountId) {
      setError('Please select a source account');
      return false;
    }
    if (!toAccountNumber) {
      setError('Please enter recipient account number');
      return false;
    }
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return false;
    }
    if (!description.trim()) {
      setError('Please enter a description for the transfer');
      return false;
    }
    if (!recipientName.trim()) {
      setError('Please enter recipient name');
      return false;
    }
    return true;
  };

  const handleTransfer = async () => {
    setError('');
    
    if (!validateForm()) {
      return;
    }

    setShowConfirmation(false);
    setIsProcessing(true);

    try {
      const transferData = {
        amount: parseFloat(amount),
        description: description.trim(),
        toAccountNumber: toAccountNumber.trim(),
        recipientName: recipientName.trim()
      };

      const result = await transferMoney(fromAccountId, transferData);

      if (result.success) {
        setSuccessMessage(`Transfer successful! Reference: ${result.data.referenceNumber}`);
        setShowSuccess(true);
        
        // Reset form
        setAmount('');
        setDescription('');
        setToAccountNumber('');
        setRecipientName('');
        
        // Navigate to dashboard after 3 seconds
        setTimeout(() => {
          navigate('/dashboard');
        }, 3000);
      } else {
        setError(result.message || 'Transfer failed. Please try again.');
      }
    } catch (error) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedAccount = accounts?.find(acc => acc.id.toString() === fromAccountId);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-4xl mx-auto">
            
            {/* Page header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    Transfer Money
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Send money to other accounts securely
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

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Transfer Form */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Transfer Details</h2>

                  {/* Error Message */}
                  {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center">
                        <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-red-800">{error}</span>
                      </div>
                    </div>
                  )}

                  {/* Success Message */}
                  {showSuccess && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center">
                        <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-green-800">{successMessage}</span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-6">
                    {/* From Account */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        From Account
                      </label>
                      <select
                        value={fromAccountId}
                        onChange={(e) => setFromAccountId(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 dark:bg-gray-700 dark:text-white"
                      >
                        <option value="">Select Account</option>
                        {accounts?.map((account) => (
                          <option key={account.id} value={account.id}>
                            {account.name} - {account.number} (Balance: {formatCurrency(account.balance)})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Recipient Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Recipient Name
                      </label>
                      <input
                        type="text"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="Enter recipient's full name"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 dark:bg-gray-700 dark:text-white"
                      />
                    </div>

                    {/* To Account Number */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        To Account Number
                      </label>
                      <input
                        type="text"
                        value={toAccountNumber}
                        onChange={(e) => setToAccountNumber(e.target.value)}
                        placeholder="Enter recipient's account number"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 dark:bg-gray-700 dark:text-white"
                      />
                    </div>

                    {/* Amount */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Amount (₹)
                      </label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        min="1"
                        step="0.01"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 dark:bg-gray-700 dark:text-white"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter transfer description (e.g., Rent payment, Birthday gift)"
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 dark:bg-gray-700 dark:text-white"
                      />
                    </div>

                    {/* Transfer Button */}
                    <button
                      onClick={() => setShowConfirmation(true)}
                      disabled={loading || isProcessing}
                      className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                    >
                      {loading || isProcessing ? 'Processing...' : 'Continue to Transfer'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Transfer Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Transfer Summary</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">From Account:</span>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedAccount ? `${selectedAccount.name} (${selectedAccount.number})` : 'Not selected'}
                      </p>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">Available Balance:</span>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedAccount ? formatCurrency(selectedAccount.balance) : 'N/A'}
                      </p>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">Recipient:</span>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {recipientName || 'Not entered'}
                      </p>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">To Account:</span>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {toAccountNumber || 'Not entered'}
                      </p>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">Amount:</span>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {amount ? formatCurrency(parseFloat(amount)) : 'Not entered'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Confirm Transfer</h3>
            
            <div className="space-y-3 mb-6">
              <div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Amount:</span>
                <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(parseFloat(amount))}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600 dark:text-gray-400">To:</span>
                <p className="font-medium text-gray-900 dark:text-white">{recipientName}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Account:</span>
                <p className="font-medium text-gray-900 dark:text-white">{toAccountNumber}</p>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowConfirmation(false)}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleTransfer}
                className="flex-1 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Confirm Transfer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransferMoney; 