import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../partials/Header';
import Sidebar from '../partials/Sidebar';

function UserProfile() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);

  const [profileData, setProfileData] = useState({
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh.kumar@securebank.in',
    phone: '+91 98765 43210',
    customerId: 'CUST123456789',
    accountType: 'Premium',
    joinDate: '2020-03-15'
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    biometricLogin: true,
    loginNotifications: true,
    transactionAlerts: true
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    marketingEmails: false
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const toggleSetting = (setting, category) => {
    if (category === 'security') {
      setSecuritySettings(prev => ({
        ...prev,
        [setting]: !prev[setting]
      }));
    } else if (category === 'notification') {
      setNotificationSettings(prev => ({
        ...prev,
        [setting]: !prev[setting]
      }));
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-6xl mx-auto">

            {/* Page header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    User Profile
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Manage your personal information and account settings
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

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Profile Picture and Basic Info */}
              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                  <div className="text-center">
                    <div className="relative inline-block">
                      <img
                        src="/src/images/user-avatar-32.png"
                        alt="Profile"
                        className="w-32 h-32 rounded-full mx-auto mb-4"
                      />
                      <button className="absolute bottom-4 right-4 bg-sky-500 text-white p-2 rounded-full hover:bg-sky-600 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </button>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {profileData.firstName} {profileData.lastName}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">{profileData.email}</p>
                    <div className="mt-4 space-y-2">
                      <div className="text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Customer ID:</span>
                        <span className="ml-2 text-gray-900 dark:text-white">{profileData.customerId}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Account Type:</span>
                        <span className="ml-2 text-sky-600 dark:text-sky-400 font-medium">{profileData.accountType}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Member Since:</span>
                        <span className="ml-2 text-gray-900 dark:text-white">
                          {new Date(profileData.joinDate).toLocaleDateString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                {/* Tab Navigation */}
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="border-b border-gray-200 dark:border-gray-700">
                    <nav className="flex space-x-8 px-6">
                      <button
                        onClick={() => setActiveTab('profile')}
                        className={`py-4 px-1 border-b-2 font-medium text-sm ${
                          activeTab === 'profile'
                            ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                            : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                        }`}
                      >
                        Personal Information
                      </button>
                      <button
                        onClick={() => setActiveTab('security')}
                        className={`py-4 px-1 border-b-2 font-medium text-sm ${
                          activeTab === 'security'
                            ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                            : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                        }`}
                      >
                        Security Settings
                      </button>
                      <button
                        onClick={() => setActiveTab('notifications')}
                        className={`py-4 px-1 border-b-2 font-medium text-sm ${
                          activeTab === 'notifications'
                            ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                            : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                        }`}
                      >
                        Notifications
                      </button>
                    </nav>
                  </div>

                  <div className="p-6">
                    {/* Personal Information Tab */}
                    {activeTab === 'profile' && (
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Personal Information
                          </h3>
                          <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-sky-600 transition-colors"
                          >
                            {isEditing ? 'Cancel' : 'Edit Profile'}
                          </button>
                        </div>

                        <form onSubmit={handleProfileUpdate}>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                First Name
                              </label>
                              <input
                                type="text"
                                value={profileData.firstName}
                                onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                                disabled={!isEditing}
                                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-sky-500 focus:border-sky-500 p-3 disabled:opacity-50"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Last Name
                              </label>
                              <input
                                type="text"
                                value={profileData.lastName}
                                onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                                disabled={!isEditing}
                                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-sky-500 focus:border-sky-500 p-3 disabled:opacity-50"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Email Address
                              </label>
                              <input
                                type="email"
                                value={profileData.email}
                                onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                                disabled={!isEditing}
                                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-sky-500 focus:border-sky-500 p-3 disabled:opacity-50"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Phone Number
                              </label>
                              <input
                                type="tel"
                                value={profileData.phone}
                                onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                                disabled={!isEditing}
                                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-sky-500 focus:border-sky-500 p-3 disabled:opacity-50"
                              />
                            </div>
                          </div>

                          {isEditing && (
                            <div className="mt-6 flex space-x-3">
                              <button
                                type="submit"
                                className="bg-sky-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-sky-600 transition-colors"
                              >
                                Save Changes
                              </button>
                              <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </form>
                      </div>
                    )}

                    {/* Security Settings Tab */}
                    {activeTab === 'security' && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                          Security Settings
                        </h3>

                        <div className="space-y-6">
                          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Add an extra layer of security to your account</p>
                            </div>
                            <button
                              onClick={() => toggleSetting('twoFactorAuth', 'security')}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                securitySettings.twoFactorAuth ? 'bg-sky-500' : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                securitySettings.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">Biometric Login</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Use fingerprint or face recognition to login</p>
                            </div>
                            <button
                              onClick={() => toggleSetting('biometricLogin', 'security')}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                securitySettings.biometricLogin ? 'bg-sky-500' : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                securitySettings.biometricLogin ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">Login Notifications</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Get notified when someone logs into your account</p>
                            </div>
                            <button
                              onClick={() => toggleSetting('loginNotifications', 'security')}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                securitySettings.loginNotifications ? 'bg-sky-500' : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                securitySettings.loginNotifications ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">Transaction Alerts</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Receive alerts for all transactions</p>
                            </div>
                            <button
                              onClick={() => toggleSetting('transactionAlerts', 'security')}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                securitySettings.transactionAlerts ? 'bg-sky-500' : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                securitySettings.transactionAlerts ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Notifications Tab */}
                    {activeTab === 'notifications' && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                          Notification Preferences
                        </h3>

                        <div className="space-y-6">
                          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">Email Notifications</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Receive important updates via email</p>
                            </div>
                            <button
                              onClick={() => toggleSetting('emailNotifications', 'notification')}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                notificationSettings.emailNotifications ? 'bg-sky-500' : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                notificationSettings.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">SMS Notifications</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Get alerts via SMS</p>
                            </div>
                            <button
                              onClick={() => toggleSetting('smsNotifications', 'notification')}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                notificationSettings.smsNotifications ? 'bg-sky-500' : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                notificationSettings.smsNotifications ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">Push Notifications</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Receive app notifications</p>
                            </div>
                            <button
                              onClick={() => toggleSetting('pushNotifications', 'notification')}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                notificationSettings.pushNotifications ? 'bg-sky-500' : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                notificationSettings.pushNotifications ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">Marketing Emails</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">Receive promotional emails</p>
                            </div>
                            <button
                              onClick={() => toggleSetting('marketingEmails', 'notification')}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                notificationSettings.marketingEmails ? 'bg-sky-500' : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                notificationSettings.marketingEmails ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default UserProfile; 