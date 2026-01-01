import React from 'react';
import { CreditCard } from 'lucide-react';

export default function SubscriptionStatus() {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 flex items-center">
          <CreditCard className="mr-2 h-5 w-5" />
          Subscription
        </h2>
      </div>
      <div className="px-6 py-4">
        <p className="text-gray-600">No active subscription</p>
      </div>
    </div>
  );
}