import React, { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { Check, ArrowRight } from 'lucide-react';

export default function BookingConfirmation() {
  const bookingId = new URLSearchParams(window.location.search).get('booking');
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          window.location.href = '/dashboard';
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 text-center">
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <Check className="h-8 w-8 text-green-500" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
        
        {bookingId ? (
          <p className="text-gray-600 mb-6">
            Your shuttle booking <span className="font-medium">#{bookingId}</span> has been confirmed successfully.
          </p>
        ) : (
          <p className="text-gray-600 mb-6">
            Your shuttle booking has been confirmed successfully.
          </p>
        )}
        
        <p className="text-sm text-gray-500 mb-8">
          You will be redirected to your dashboard in {countdown} seconds...
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            Go to Dashboard
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          
          <Link
            to="/booking"
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Book Another Trip
          </Link>
        </div>
      </div>
    </div>
  );
}