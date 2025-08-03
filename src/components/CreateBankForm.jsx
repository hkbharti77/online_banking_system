import React, { useState } from 'react';
import bankService from '../api/bankService';

const CreateBankForm = ({ onSuccess, onError, className = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    branch: '',
    address: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Bank name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Bank name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Bank name must be at least 3 characters';
    } else if (formData.name.trim().length > 100) {
      newErrors.name = 'Bank name cannot exceed 100 characters';
    }

    // Branch validation
    if (!formData.branch.trim()) {
      newErrors.branch = 'Branch name is required';
    } else if (formData.branch.trim().length < 2) {
      newErrors.branch = 'Branch name must be at least 2 characters';
    } else if (formData.branch.trim().length > 50) {
      newErrors.branch = 'Branch name cannot exceed 50 characters';
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    } else if (formData.address.trim().length < 10) {
      newErrors.address = 'Address must be at least 10 characters';
    } else if (formData.address.trim().length > 200) {
      newErrors.address = 'Address cannot exceed 200 characters';
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10,15}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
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
      const result = await bankService.createBank({
        name: formData.name.trim(),
        branch: formData.branch.trim(),
        address: formData.address.trim(),
        phone: parseInt(formData.phone.replace(/\s/g, ''))
      });
      
      if (result.success) {
        // Reset form
        setFormData({
          name: '',
          branch: '',
          address: '',
          phone: ''
        });
        
        if (onSuccess) {
          onSuccess(result.data);
        }
      } else {
        setErrors({ 
          general: result.message || 'Bank creation failed. Please try again.' 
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
        onError('An error occurred during bank creation');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const formatPhoneNumber = (value) => {
    // Remove non-numeric characters except spaces
    const numericValue = value.replace(/[^0-9\s]/g, '');
    
    // Limit to 15 digits
    const digits = numericValue.replace(/\s/g, '');
    if (digits.length > 15) {
      return digits.substring(0, 15);
    }
    
    return numericValue;
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Create New Bank</h3>
        <p className="text-sm text-gray-600">Register a new bank branch in the system</p>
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
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Bank Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className={`block w-full px-3 py-2 border placeholder-gray-400 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
              errors.name 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-sky-500 focus:border-sky-500'
            }`}
            placeholder="e.g., State Bank of India"
            value={formData.name}
            onChange={handleChange}
            disabled={isLoading}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1">
            Branch Name *
          </label>
          <input
            id="branch"
            name="branch"
            type="text"
            required
            className={`block w-full px-3 py-2 border placeholder-gray-400 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
              errors.branch 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-sky-500 focus:border-sky-500'
            }`}
            placeholder="e.g., Main Branch"
            value={formData.branch}
            onChange={handleChange}
            disabled={isLoading}
          />
          {errors.branch && (
            <p className="mt-1 text-sm text-red-600">{errors.branch}</p>
          )}
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
            Address *
          </label>
          <textarea
            id="address"
            name="address"
            required
            rows={3}
            className={`block w-full px-3 py-2 border placeholder-gray-400 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
              errors.address 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-sky-500 focus:border-sky-500'
            }`}
            placeholder="e.g., 123 Main Street, City, State, PIN Code"
            value={formData.address}
            onChange={handleChange}
            disabled={isLoading}
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">{errors.address}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className={`block w-full px-3 py-2 border placeholder-gray-400 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
              errors.phone 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-sky-500 focus:border-sky-500'
            }`}
            placeholder="e.g., 1234567890"
            value={formData.phone}
            onChange={(e) => handleChange({ target: { name: 'phone', value: formatPhoneNumber(e.target.value) }})}
            disabled={isLoading}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating Bank...
              </div>
            ) : (
              'Create Bank'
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
              <strong>Note:</strong> This will register a new bank branch in the system. The bank will be available for account creation and other banking operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateBankForm; 