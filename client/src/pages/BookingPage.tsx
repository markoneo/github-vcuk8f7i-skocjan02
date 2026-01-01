import React from 'react';
import Navigation from '../components/modern/Navigation';
import BookingForm from '../components/modern/BookingForm';

export default function BookingPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const preSelectedService = urlParams.get('service');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Book Your Shuttle
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Reserve your comfortable transport to the UNESCO World Heritage Škocjan Caves
            </p>
          </div>

          <BookingForm preSelectedService={preSelectedService || undefined} />
        </div>
      </div>
    </div>
  );
}