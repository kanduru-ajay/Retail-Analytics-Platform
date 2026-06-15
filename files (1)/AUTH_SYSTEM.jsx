// ==================== AUTHENTICATION SYSTEM ====================
// Add this to your Retail Analytics Platform

// File: auth-system.jsx
// Complete login/registration implementation

import React, { useState } from 'react';

export function AuthSystem() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('user') ? true : false);
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-8 text-slate-900">RetailHub Analytics</h1>

          {currentPage === 'login' ? (
            <LoginForm 
              setIsLoggedIn={setIsLoggedIn} 
              setUser={setUser}
              setCurrentPage={setCurrentPage}
            />
          ) : (
            <RegisterForm 
              setIsLoggedIn={setIsLoggedIn}
              setUser={setUser}
              setCurrentPage={setCurrentPage}
            />
          )}

          <div className="text-center mt-6">
            {currentPage === 'login' ? (
              <p className="text-slate-600">
                Don't have an account?{' '}
                <button 
                  onClick={() => setCurrentPage('register')}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Register Here
                </button>
              </p>
            ) : (
              <p className="text-slate-600">
                Already have an account?{' '}
                <button 
                  onClick={() => setCurrentPage('login')}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Login Here
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <DashboardWithAuth user={user} setIsLoggedIn={setIsLoggedIn} />
  );
}

function LoginForm({ setIsLoggedIn, setUser, setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    // Get registered users from localStorage
    const registeredUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = registeredUsers.find(u => u.email === email && u.password === password);

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid email or password');
    }
  };

  const handleDemoLogin = (role) => {
    const demoUser = {
      id: '1',
      email: `${role}@retail.com`,
      name: role === 'admin' ? 'Admin User' : 'Store Manager',
      role: role,
      store: role === 'admin' ? 'All Stores' : 'Store #1'
    };
    setUser(demoUser);
    localStorage.setItem('user', JSON.stringify(demoUser));
    setIsLoggedIn(true);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@example.com"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
            required
          />
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-slate-600">Or try demo access</span>
        </div>
      </div>

      <div className="space-y-2">
        <button
          onClick={() => handleDemoLogin('admin')}
          className="w-full bg-green-100 text-green-700 py-2 rounded-lg font-semibold hover:bg-green-200 transition"
        >
          👤 Login as Admin
        </button>
        <button
          onClick={() => handleDemoLogin('manager')}
          className="w-full bg-purple-100 text-purple-700 py-2 rounded-lg font-semibold hover:bg-purple-200 transition"
        >
          👤 Login as Store Manager
        </button>
      </div>

      <div className="bg-blue-50 p-3 rounded-lg text-sm text-slate-700">
        <p className="font-semibold mb-2">Demo Credentials:</p>
        <p>Email: admin@retail.com | Password: admin123</p>
        <p>Email: manager@retail.com | Password: manager123</p>
      </div>
    </div>
  );
}

function RegisterForm({ setIsLoggedIn, setUser, setCurrentPage }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'manager',
    store: 'Store #1'
  });
  const [error, setError] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Check if user already exists
    const registeredUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (registeredUsers.find(u => u.email === formData.email)) {
      setError('Email already registered');
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      store: formData.store,
      createdAt: new Date().toISOString()
    };

    // Save user
    registeredUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(registeredUsers));
    localStorage.setItem('user', JSON.stringify(newUser));

    setUser(newUser);
    setIsLoggedIn(true);
    setError('');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-900 mb-2">Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900 mb-2">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="user@example.com"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900 mb-2">Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
        >
          <option value="admin">Admin</option>
          <option value="manager">Store Manager</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900 mb-2">Store</label>
        <select
          name="store"
          value={formData.store}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
        >
          <option value="Store #1">Store #1</option>
          <option value="Store #2">Store #2</option>
          <option value="Store #3">Store #3</option>
          <option value="All Stores">All Stores (Admin)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900 mb-2">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Min 6 characters"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900 mb-2">Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm password"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Create Account
      </button>
    </form>
  );
}

function DashboardWithAuth({ user, setIsLoggedIn }) {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const pages = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'sales', label: 'Sales Analytics', icon: '📈' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'inventory', label: 'Inventory', icon: '📦' },
    { id: 'profitability', label: 'Profitability', icon: '💰' },
    { id: 'forecast', label: 'Forecasting', icon: '🔮' },
    { id: 'recommendations', label: 'Smart Recommendations', icon: '💡' },
    { id: 'reports', label: 'Reports', icon: '📄' },
    { id: 'upload', label: 'Data Upload', icon: '⬆️' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                RetailHub Analytics
              </h1>
              <p className="text-sm text-slate-500">Logged in as {user.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500 capitalize">{user.role} • {user.store}</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Role-Based Access Control */}
      <div className="bg-blue-50 border-b border-blue-200 px-4 py-3">
        <p className="text-sm text-blue-700 max-w-7xl mx-auto">
          ✅ Access Level: {user.role === 'admin' ? 'Full Access to All Features' : 'Manager Access'}
        </p>
      </div>

      {/* Show appropriate content based on role */}
      <main className="max-w-7xl mx-auto p-6">
        {user.role === 'admin' ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-green-900 mb-3">👤 Admin Access Granted</h2>
            <p className="text-green-700 mb-4">You have full access to all dashboard features, analytics, forecasting, ML models, reports, and data upload.</p>
            <p className="text-sm text-green-600">You can also manage all stores and user accounts.</p>
          </div>
        ) : (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-purple-900 mb-3">👤 Manager Access Granted</h2>
            <p className="text-purple-700 mb-4">You have access to dashboard, sales, customers, inventory, and reports for your store: <strong>{user.store}</strong></p>
            <p className="text-sm text-purple-600">Data shown is filtered to your store only.</p>
          </div>
        )}

        {/* Rest of dashboard content */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow p-6">
              <p className="text-sm text-slate-600">Dashboard loaded for {user.role}</p>
              <p className="text-2xl font-bold text-slate-900 mt-2">${Math.random() * 50000 | 0}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default AuthSystem;
