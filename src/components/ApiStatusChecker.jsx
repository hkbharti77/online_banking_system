import React, { useState, useEffect } from 'react';
import { API_CONFIG } from '../config/config';

const ApiStatusChecker = () => {
  const [status, setStatus] = useState('checking');
  const [error, setError] = useState(null);
  const [lastChecked, setLastChecked] = useState(null);

  const checkApiStatus = async () => {
    setStatus('checking');
    setError(null);
    
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors',
      });
      
      if (response.ok) {
        setStatus('connected');
      } else {
        setStatus('error');
        setError(`HTTP ${response.status}: ${response.statusText}`);
      }
    } catch (err) {
      setStatus('error');
      setError(err.message);
    }
    
    setLastChecked(new Date());
  };

  useEffect(() => {
    checkApiStatus();
  }, []);

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return 'text-green-600 bg-green-100';
      case 'error': return 'text-red-600 bg-red-100';
      case 'checking': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'connected': return '✅';
      case 'error': return '❌';
      case 'checking': return '⏳';
      default: return '❓';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg border p-4 max-w-sm">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-900">API Status</h3>
        <button
          onClick={checkApiStatus}
          className="text-xs text-blue-600 hover:text-blue-800"
        >
          Refresh
        </button>
      </div>
      
      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
        <span className="mr-1">{getStatusIcon()}</span>
        {status === 'connected' && 'Connected'}
        {status === 'error' && 'Error'}
        {status === 'checking' && 'Checking...'}
      </div>
      
      {error && (
        <div className="mt-2 text-xs text-red-600">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      <div className="mt-2 text-xs text-gray-500">
        <div>Base URL: {API_CONFIG.BASE_URL}</div>
        {lastChecked && (
          <div>Last checked: {lastChecked.toLocaleTimeString()}</div>
        )}
      </div>
      
      {status === 'error' && (
        <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
          <strong>💡 Tips:</strong>
          <ul className="mt-1 space-y-1">
            <li>• Ensure backend server is running on port 8182</li>
            <li>• Check if CORS is properly configured</li>
            <li>• Verify authentication token is valid</li>
            <li>• App will use mock data if backend is unavailable</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ApiStatusChecker; 