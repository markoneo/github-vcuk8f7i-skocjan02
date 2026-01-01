import React from 'react';
import { useAuth } from '../components/auth/AuthProvider';
import { Link } from 'wouter';
import { LogOut, ShoppingBag, CreditCard, User as UserIcon } from 'lucide-react';
import SubscriptionStatus from '../components/payments/SubscriptionStatus';
import OrderHistory from '../components/payments/OrderHistory';

export default function Dashboard() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="/skocjan_shuttle_logo_transparent.png" 
              alt="Škocjan Shuttle Logo" 
              className="h-10"
            />
            <h1 className="ml-4 text-xl font-bold text-gray-900">Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">{user?.email}</span>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              <LogOut size={16} className="mr-1.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Account</h2>
              </div>
              <nav className="px-3 py-3">
                <Link 
                  to="/dashboard" 
                  className="flex items-center px-3 py-2 text-sm font-medium rounded-md bg-primary-50 text-primary-700"
                >
                  <UserIcon className="mr-3 h-5 w-5" />
                  Dashboard
                </Link>
                <Link 
                  to="/products" 
                  className="flex items-center px-3 py-2 mt-1 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                >
                  <ShoppingBag className="mr-3 h-5 w-5" />
                  Products
                </Link>
                <Link 
                  to="/payment-methods" 
                  className="flex items-center px-3 py-2 mt-1 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                >
                  <CreditCard className="mr-3 h-5 w-5" />
                  Payment Methods
                </Link>
              </nav>
            </div>
            
            {/* Subscription Status */}
            <SubscriptionStatus />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow rounded-lg mb-6">
              <div className="px-6 py-5 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Welcome, {user?.email}</h3>
              </div>
              <div className="px-6 py-5">
                <p className="text-gray-600">
                  From your dashboard, you can view your subscription status, purchase history, and manage your account.
                </p>
                <div className="mt-4 flex">
                  <Link
                    to="/products"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
                  >
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Browse Products
                  </Link>
                </div>
              </div>
            </div>

            {/* Order History */}
            <OrderHistory />
          </div>
        </div>
      </main>
    </div>
  );
}