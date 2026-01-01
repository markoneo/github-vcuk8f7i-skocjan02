import React from 'react';
import { useAuth } from '../auth/AuthProvider';
import { useLocation } from 'wouter';

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  duration: string;
}

export default function ProductCard({ name, description, price, duration }: ProductCardProps) {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const handleBooking = async () => {
    if (!user) {
      setLocation('/signin?redirect=booking');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      // Redirect to booking page with pre-selected service
      setLocation(`/booking?service=${encodeURIComponent(name)}`);
    } catch (error: any) {
      console.error('Error during booking redirect:', error);
      setError(error.message || 'Failed to initiate booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 mb-4 h-12 overflow-hidden text-ellipsis">
          {description}
        </p>
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">
            {price}
          </div>
          <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
            {duration}
          </span>
        </div>
      </div>
      <div className="px-6 pb-6">
        <button
          onClick={handleBooking}
          disabled={loading}
          className={`w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors ${
            loading ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {loading ? 'Processing...' : 'Book Now'}
        </button>
        {error && (
          <p className="mt-2 text-xs text-red-600">{error}</p>
        )}
      </div>
    </div>
  );
}