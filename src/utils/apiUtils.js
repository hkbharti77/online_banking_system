// API utility functions
import { API_CONFIG, ERROR_MESSAGES, VALIDATION_RULES } from '../config/config';

// Format error messages from API responses
export const formatErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  
  if (error.message) {
    return error.message;
  }
  
  return ERROR_MESSAGES.SERVER_ERROR;
};

// Validate email format
export const validateEmail = (email) => {
  return VALIDATION_RULES.EMAIL.PATTERN.test(email);
};

// Validate password strength
export const validatePassword = (password) => {
  const { PASSWORD } = VALIDATION_RULES;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const errors = [];
  
  if (password.length < PASSWORD.MIN_LENGTH) {
    errors.push(`Password must be at least ${PASSWORD.MIN_LENGTH} characters long`);
  }
  
  if (PASSWORD.REQUIRE_UPPERCASE && !hasUpperCase) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (PASSWORD.REQUIRE_LOWERCASE && !hasLowerCase) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (PASSWORD.REQUIRE_NUMBERS && !hasNumbers) {
    errors.push('Password must contain at least one number');
  }
  
  if (PASSWORD.REQUIRE_SPECIAL_CHARS && !hasSpecialChar) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    score: [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar, password.length >= PASSWORD.MIN_LENGTH].filter(Boolean).length
  };
};

// Validate phone number
export const validatePhone = (phone) => {
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  return VALIDATION_RULES.PHONE.PATTERN.test(cleanPhone);
};

// Format phone number for display
export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3];
  }
  return phone;
};

// Handle API response
export const handleApiResponse = (response) => {
  if (response.success) {
    return {
      success: true,
      data: response.data,
      message: response.message
    };
  } else {
    return {
      success: false,
      message: response.message,
      error: response.error
    };
  }
};

// Debounce function for API calls
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Retry function for failed API calls
export const retryApiCall = async (apiCall, maxRetries = API_CONFIG.RETRY_ATTEMPTS, delay = API_CONFIG.RETRY_DELAY) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiCall();
    } catch (error) {
      if (i === maxRetries - 1) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
    }
  }
}; 