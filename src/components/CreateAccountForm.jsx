import React, { useState } from 'react';
import accountService from '../api/accountService';
import { useAuth } from '../auth/AuthContext';

const CreateAccountForm = ({ onSuccess, onError, className = '' }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    accountNumber: '',
    accountType: 'Savings',
    balance: '0.00'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Mock bank data - in real app this would come from API
  const banks = [
    { id: 1, name: 'State Bank of India', branch: 'Main Branch' },
    { id: 2, name: 'HDFC Bank', branch: 'Central Branch' },
    { id: 3, name: 'ICICI Bank', branch: 'Downtown Branch' },
    { id: 4, name: 'Axis Bank', branch: 'City Center Branch' }
  ];

  const accountTypes = [
    { value: 'Savings', label: 'Savings Account' },
    { value: 'Checking', label: 'Checking Account' },
    { value: 'Current', label: 'Current Account' },
    { value: 'Fixed', label: 'Fixed Deposit' },
    { value: 'Credit', label: 'Credit Account' }
  ];

  const validateForm = () => {
    const newErrors = {};

    // Account number validation
    if (!formData.accountNumber) {
      newErrors.accountNumber = 'Account number is required';
    } else if (!/^\d{9,12}$/.test(formData.accountNumber)) {
      newErrors.accountNumber = 'Account number must be 9-12 digits';
    }

    // Account type validation
    if (!formData.accountType) {
      newErrors.accountType = 'Account type is required';
    }

    // Balance validation
    if (formData.balance === '') {
      newErrors.balance = 'Initial balance is required';
    } else if (isNaN(parseFloat(formData.balance)) || parseFloat(formData.balance) < 0) {
      newErrors.balance = 'Please enter a valid balance amount';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      // For demo purposes, using bank ID 1 (State Bank of India)
      // In real app, you might have a bank selection dropdown
      const bankId = 1;
      
      const result = await accountService.createAccount(user.id, bankId, {
        accountNumber: parseInt(formData.accountNumber),
        accountType: formData.accountType,
        balance: parseFloat(formData.balance)
      });
      
      if (result.success) {
        // Reset form
        setFormData({
          accountNumber: '',
          accountType: 'Savings',
          balance: '0.00'
        });
        
        if (onSuccess) {
          onSuccess(result.data);
        }
      } else {
        setErrors({ 
          general: result.message || 'Account creation failed. Please try again.' 
        });
        
        if (onError) {
          onError(result.message);
        }
      }
    } catch (error) {
      setErrors({ 
        general: 'An error occurred. Please try again.' 
      });
      
      if (onError) {
        onError('An error occurred during account creation');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const formatAccountNumber = (value) => {
    // Remove non-numeric characters
    return value.replace(/[^0-9]/g, '');
  };

  const formatBalance = (value) => {
    // Remove non-numeric characters except decimal point
    const numericValue = value.replace(/[^0-9.]/g, '');
    
    // Ensure only one decimal point
    const parts = numericValue.split('.');
    if (parts.length > 2) {
      return parts[0] + '.' + parts.slice(1).join('');
    }
    
    // Limit to 2 decimal places
    if (parts.length === 2 && parts[1].length > 2) {
      return parts[0] + '.' + parts[1].substring(0, 2);
    }
    
    return numericValue;
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Create New Account</h3>
        <p className="text-sm text-gray-600">Open a new bank account for your profile</p>
      </div>

      {/* Error Message Display */}
      {errors.general && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-800">{errors.general}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="accountNumber" className="block text-sm font-medium text-gray-700 mb-1">
            Account Number
          </label>
          <input
            id="accountNumber"
            name="accountNumber"
            type="text"
            required
            className={`block w-full px-3 py-2 border placeholder-gray-400 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
              errors.accountNumber 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-sky-500 focus:border-sky-500'
            }`}
            placeholder="123456789"
            value={formData.accountNumber}
            onChange={(e) => handleChange({ target: { name: 'accountNumber', value: formatAccountNumber(e.target.value) }})}
            disabled={isLoading}
          />
          {errors.accountNumber && (
            <p className="mt-1 text-sm text-red-600">{errors.accountNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor="accountType" className="block text-sm font-medium text-gray-700 mb-1">
            Account Type
          </label>
          <select
            id="accountType"
            name="accountType"
            required
            className={`block w-full px-3 py-2 border placeholder-gray-400 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
              errors.accountType 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-sky-500 focus:border-sky-500'
            }`}
            value={formData.accountType}
            onChange={handleChange}
            disabled={isLoading}
          >
            {accountTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.accountType && (
            <p className="mt-1 text-sm text-red-600">{errors.accountType}</p>
          )}
        </div>

        <div>
          <label htmlFor="balance" className="block text-sm font-medium text-gray-700 mb-1">
            Initial Balance ($)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm">$</span>
            </div>
            <input
              id="balance"
              name="balance"
              type="text"
              required
              className={`block w-full pl-7 pr-3 py-2 border placeholder-gray-400 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
                errors.balance 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-sky-500 focus:border-sky-500'
              }`}
              placeholder="0.00"
              value={formData.balance}
              onChange={(e) => handleChange({ target: { name: 'balance', value: formatBalance(e.target.value) }})}
              disabled={isLoading}
            />
          </div>
          {errors.balance && (
            <p className="mt-1 text-sm text-red-600">{errors.balance}</p>
          )}
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating Account...
              </div>
            ) : (
              'Create Account'
            )}
          </button>
        </div>
      </form>

      <div className="mt-4 p-3 bg-blue-50 rounded-md">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Your new account will be created with State Bank of India. You can manage multiple accounts from your dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccountForm; 