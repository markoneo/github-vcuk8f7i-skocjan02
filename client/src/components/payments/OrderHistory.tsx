import React from 'react';
import { Package } from 'lucide-react';

export default function OrderHistory() {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 flex items-center">
          <Package className="mr-2 h-5 w-5" />
          Order History
        </h2>
      </div>
      <div className="px-6 py-4">
        <p className="text-gray-600">No orders yet</p>
      </div>
    </div>
  );
}