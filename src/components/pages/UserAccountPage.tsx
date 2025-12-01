import { useState } from 'react';
import Header from '../Header';
import Footer from '../Footer';

interface UserAccountPageProps {
  user: { email: string; name: string; role?: 'user' | 'admin' };
  onLogout: () => void;
  onNavigate: (page: string) => void;
  cartItemCount: number;
  onCartClick: () => void;
  onAdminClick: () => void;
  onUserLoginClick: () => void;
}

export default function UserAccountPage({
  user,
  onLogout,
  onNavigate,
  cartItemCount,
  onCartClick,
  onAdminClick,
  onUserLoginClick
}: UserAccountPageProps) {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartItemCount={cartItemCount}
        onCartClick={onCartClick}
        onAdminClick={onAdminClick}
        onNavigate={onNavigate}
        onUserLoginClick={onUserLoginClick}
        currentUser={user}
      />

      <div className="flex-1 bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="mb-8 flex items-center gap-2 text-sm text-gray-600">
            <button onClick={() => onNavigate('/')} className="hover:text-gray-900">HOME</button>
            <span>/</span>
            <button onClick={() => onNavigate('/')} className="hover:text-gray-900">SHOP</button>
            <span>/</span>
            <span className="text-gray-900 font-medium">MY ACCOUNT</span>
          </div>

          <h1 className="text-3xl font-bold mb-8">My Account</h1>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="md:col-span-1">
              <nav className="bg-white rounded-lg shadow-sm p-6 space-y-2">
                <button
                  onClick={() => setActiveSection('dashboard')}
                  className={`w-full text-left px-4 py-2 rounded transition-colors ${
                    activeSection === 'dashboard'
                      ? 'bg-gray-100 font-medium'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  DASHBOARD
                </button>
                <button
                  onClick={() => setActiveSection('orders')}
                  className={`w-full text-left px-4 py-2 rounded transition-colors ${
                    activeSection === 'orders'
                      ? 'bg-gray-100 font-medium'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  ORDERS
                </button>
                <button
                  onClick={() => setActiveSection('wishlist')}
                  className={`w-full text-left px-4 py-2 rounded transition-colors ${
                    activeSection === 'wishlist'
                      ? 'bg-gray-100 font-medium'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  WISHLIST
                </button>
                <button
                  onClick={() => setActiveSection('wallet')}
                  className={`w-full text-left px-4 py-2 rounded transition-colors ${
                    activeSection === 'wallet'
                      ? 'bg-gray-100 font-medium'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  LBH WALLET
                </button>
                <button
                  onClick={() => onNavigate('/')}
                  className="w-full text-left px-4 py-2 rounded hover:bg-gray-50 transition-colors"
                >
                  SHOP LBH
                </button>
                <button
                  onClick={() => setActiveSection('addresses')}
                  className={`w-full text-left px-4 py-2 rounded transition-colors ${
                    activeSection === 'addresses'
                      ? 'bg-gray-100 font-medium'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  ADDRESSES
                </button>
                <button
                  onClick={() => setActiveSection('account-details')}
                  className={`w-full text-left px-4 py-2 rounded transition-colors ${
                    activeSection === 'account-details'
                      ? 'bg-gray-100 font-medium'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  ACCOUNT DETAILS
                </button>
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 rounded hover:bg-gray-50 transition-colors text-red-600"
                >
                  LOGOUT
                </button>
              </nav>
            </div>

            {/* Main Content */}
            <div className="md:col-span-3">
              <div className="bg-white rounded-lg shadow-sm p-8">
                {activeSection === 'dashboard' && (
                  <div>
                    <p className="mb-4">
                      Hello <strong>{user.name}</strong> (not <strong>{user.name}</strong>?{' '}
                      <button onClick={onLogout} className="text-pink-500 hover:text-pink-600">
                        Log out
                      </button>
                      )
                    </p>
                    <p className="text-gray-600 mb-6">
                      From your account dashboard you can view your{' '}
                      <button
                        onClick={() => setActiveSection('orders')}
                        className="text-pink-500 hover:text-pink-600"
                      >
                        recent orders
                      </button>
                      , manage your{' '}
                      <button
                        onClick={() => setActiveSection('addresses')}
                        className="text-pink-500 hover:text-pink-600"
                      >
                        shipping and billing addresses
                      </button>
                      {' '}and{' '}
                      <button
                        onClick={() => setActiveSection('account-details')}
                        className="text-pink-500 hover:text-pink-600"
                      >
                        edit your password and account details
                      </button>
                      . To return to our Shop{' '}
                      <button onClick={() => onNavigate('/')} className="text-pink-500 hover:text-pink-600">
                        click here
                      </button>
                      .
                    </p>
                  </div>
                )}

                {activeSection === 'orders' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Orders</h2>
                    <div className="text-center py-12 text-gray-500">
                      <p>No orders yet.</p>
                      <button
                        onClick={() => onNavigate('/')}
                        className="mt-4 text-pink-500 hover:text-pink-600"
                      >
                        Browse Products
                      </button>
                    </div>
                  </div>
                )}

                {activeSection === 'wishlist' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Wishlist</h2>
                    <div className="text-center py-12 text-gray-500">
                      <p>Your wishlist is empty.</p>
                      <button
                        onClick={() => onNavigate('/')}
                        className="mt-4 text-pink-500 hover:text-pink-600"
                      >
                        Add Products
                      </button>
                    </div>
                  </div>
                )}

                {activeSection === 'wallet' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">LBH Wallet</h2>
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <div className="text-center">
                        <p className="text-gray-600 mb-2">Current Balance</p>
                        <p className="text-4xl font-bold">₹0.00</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === 'addresses' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Addresses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="border border-gray-200 rounded-lg p-6">
                        <h3 className="font-bold mb-4">Billing Address</h3>
                        <p className="text-gray-500 mb-4">
                          You have not set up this type of address yet.
                        </p>
                        <button className="text-pink-500 hover:text-pink-600">
                          Add
                        </button>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-6">
                        <h3 className="font-bold mb-4">Shipping Address</h3>
                        <p className="text-gray-500 mb-4">
                          You have not set up this type of address yet.
                        </p>
                        <button className="text-pink-500 hover:text-pink-600">
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeSection === 'account-details' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Account Details</h2>
                    <form className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={user.email}
                          disabled
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Current Password
                        </label>
                        <input
                          type="password"
                          placeholder="Leave blank to keep current password"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          New Password
                        </label>
                        <input
                          type="password"
                          placeholder="Leave blank to keep current password"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          placeholder=""
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        SAVE CHANGES
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
