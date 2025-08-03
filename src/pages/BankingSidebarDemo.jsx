import React from 'react';
import BankingSidebar from '../components/BankingSidebar';

const BankingSidebarDemo = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <BankingSidebar />
      
      {/* Main Content */}
      <div className="lg:ml-64 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">🏦 MyBank - Modern Banking Sidebar</h1>
          
          {/* Design Overview */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Desktop View */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Desktop View</h2>
              <div className="space-y-3 text-sm text-gray-600">
                <p>• Fixed left sidebar (256px width)</p>
                <p>• Dark blue background (#1E3A8A)</p>
                <p>• White text with hover effects</p>
                <p>• Active state highlighting</p>
                <p>• Consistent spacing and typography</p>
                <p>• Brand logo at the top</p>
              </div>
            </div>
            
            {/* Mobile View */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Mobile View</h2>
              <div className="space-y-3 text-sm text-gray-600">
                <p>• Hamburger menu button (top-left)</p>
                <p>• Overlay sidebar with backdrop</p>
                <p>• Same styling as desktop</p>
                <p>• Auto-close on navigation</p>
                <p>• Touch-friendly interactions</p>
                <p>• Responsive breakpoint: lg (1024px)</p>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Navigation Items</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Dashboard', icon: '📊', path: '/dashboard' },
                { name: 'My Accounts', icon: '💳', path: '/accounts' },
                { name: 'Transfer Money', icon: '💸', path: '/transfer' },
                { name: 'Transactions', icon: '📋', path: '/transactions' },
                { name: 'Profile', icon: '👤', path: '/profile' },
                { name: 'Support', icon: '🆘', path: '/support' },
                { name: 'Logout', icon: '🚪', path: '/logout' }
              ].map((item) => (
                <div key={item.name} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-xl mr-3">{item.icon}</span>
                  <span className="font-medium text-gray-700">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Design Features */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Design Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Visual Design</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Dark blue background (#1E3A8A)</li>
                  <li>• White text for contrast</li>
                  <li>• Subtle borders and shadows</li>
                  <li>• Smooth hover transitions</li>
                  <li>• Active state highlighting</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">User Experience</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Intuitive icon placement</li>
                  <li>• Consistent spacing</li>
                  <li>• Clear visual hierarchy</li>
                  <li>• Responsive design</li>
                  <li>• Accessibility considerations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">How to Use</h3>
            <p className="text-blue-800 text-sm">
              The sidebar is now ready to use! Simply import <code className="bg-blue-100 px-1 rounded">BankingSidebar</code> 
              from <code className="bg-blue-100 px-1 rounded">src/components/BankingSidebar.jsx</code> and add it to your layout. 
              The component handles both desktop and mobile views automatically.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankingSidebarDemo; 