// Environment-specific configuration

const ENV = process.env.NODE_ENV || 'development';

const ENVIRONMENTS = {
  development: {
    API_BASE_URL: 'http://localhost:8182',
    API_TIMEOUT: 10000,
    ENABLE_LOGGING: true,
    ENABLE_DEBUG: true,
  },
  staging: {
    API_BASE_URL: 'https://staging-api.yourbank.com',
    API_TIMEOUT: 15000,
    ENABLE_LOGGING: true,
    ENABLE_DEBUG: false,
  },
  production: {
    API_BASE_URL: 'https://api.yourbank.com',
    API_TIMEOUT: 20000,
    ENABLE_LOGGING: false,
    ENABLE_DEBUG: false,
  },
  test: {
    API_BASE_URL: 'http://localhost:8182',
    API_TIMEOUT: 5000,
    ENABLE_LOGGING: false,
    ENABLE_DEBUG: true,
  },
};

// Get current environment config
export const getEnvironmentConfig = () => {
  return ENVIRONMENTS[ENV] || ENVIRONMENTS.development;
};

// Export current environment
export const CURRENT_ENV = ENV;

// Export environment-specific values
export const {
  API_BASE_URL,
  API_TIMEOUT,
  ENABLE_LOGGING,
  ENABLE_DEBUG,
} = getEnvironmentConfig();

// Helper function to check if we're in development
export const isDevelopment = () => ENV === 'development';

// Helper function to check if we're in production
export const isProduction = () => ENV === 'production';

// Helper function to check if we're in test
export const isTest = () => ENV === 'test';

export default getEnvironmentConfig(); 