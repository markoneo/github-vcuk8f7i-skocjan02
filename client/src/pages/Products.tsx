import React from 'react';
import { Link } from 'wouter';
import { useAuth } from '../components/auth/AuthProvider';
import { LogOut, ShoppingBag, CreditCard, User as UserIcon, ArrowLeft } from 'lucide-react';
import ProductList from '../components/payments/ProductList';

export default function Products() {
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
            <h1 className="ml-4 text-xl font-bold text-gray-900">Products</h1>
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
        <div className="mb-6">
          <Link to="/dashboard" className="inline-flex items-center text-primary-600 hover:text-primary-700">
            <ArrowLeft size={16} className="mr-1.5" />
            Back to Dashboard
          </Link>
        </div>

        <div className="bg-white shadow rounded-lg overflow-hidden mb-8">
          <div className="px-6 py-5 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Available Products</h2>
          </div>
          <div className="px-6 py-5">
            <ProductList />
          </div>
        </div>
      </main>
    </div>
  );
}