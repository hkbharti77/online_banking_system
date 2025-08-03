import React, { useEffect } from 'react';
import {
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

import './css/style.css';

import './charts/ChartjsConfig';

// Import auth components
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';
import NavigationGuard from './components/NavigationGuard';

// Import transaction components
import { TransactionProvider } from './context/TransactionContext';
import { AccountProvider } from './context/AccountContext';

// Import pages
import Dashboard from './pages/dashboard/Dashboard';
import AccountDetails from './pages/AccountDetails';
import TransferMoney from './pages/TransferMoney';
import BankManagement from './pages/BankManagement';
// import ContactSupport from './pages/ContactSupport';
import TransactionHistoryPage from './pages/TransactionHistory';
// import Settings from './pages/Settings';
import LandingPage from './pages/dashboard/LandingPage';
import BankingSidebarDemo from './pages/BankingSidebarDemo';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ApiStatusChecker from './components/ApiStatusChecker';

function App() {

  const location = useLocation();

  useEffect(() => {
    document.querySelector('html').style.scrollBehavior = 'auto'
    window.scroll({ top: 0 })
    document.querySelector('html').style.scrollBehavior = ''
  }, [location.pathname]); // triggered on route change

  return (
    <AuthProvider>
      <AccountProvider>
        <TransactionProvider>
          <NavigationGuard>
          <Routes>
            <Route exact path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/account/:accountId" element={
              <ProtectedRoute>
                <AccountDetails />
              </ProtectedRoute>
            } />
            <Route path="/transfer" element={
              <ProtectedRoute>
                <TransferMoney />
              </ProtectedRoute>
            } />
            <Route path="/bank-management" element={
              <ProtectedRoute>
                <BankManagement />
              </ProtectedRoute>
            } />
            <Route path="/transactions" element={
              <ProtectedRoute>
                <TransactionHistoryPage />
              </ProtectedRoute>
            } />
            <Route path="/sidebar-demo" element={
              <ProtectedRoute>
                <BankingSidebarDemo />
              </ProtectedRoute>
            } />
          </Routes>
          
          {/* API Status Checker - Only show in development */}
          {process.env.NODE_ENV === 'development' && <ApiStatusChecker />}
        </NavigationGuard>
        </TransactionProvider>
      </AccountProvider>
    </AuthProvider>
  );
}

export default App;
