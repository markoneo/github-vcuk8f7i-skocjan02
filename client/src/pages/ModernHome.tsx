import React from 'react';
import Navigation from '../components/modern/Navigation';
import HeroSection from '../components/modern/HeroSection';
import UNESCOInfo from '../components/UNESCOInfo';
import ProductList from '../components/payments/ProductList';
import { Car, Shield, Clock, Award } from 'lucide-react';

export default function ModernHome() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <HeroSection />
      
      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="responsive-text-4xl font-bold text-gray-900 mb-4">
              Our Shuttle Services
            </h2>
            <p className="responsive-text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from our flexible transport options to reach Škocjan Caves comfortably and safely.
            </p>
          </div>
          
          <ProductList />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="responsive-text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Service
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Car className="w-8 h-8 text-white" />
              </div>
              <h3 className="responsive-text-xl font-semibold mb-3">Professional Drivers</h3>
              <p className="responsive-text-base text-gray-600">
                Licensed, experienced drivers who know the region well
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="responsive-text-xl font-semibold mb-3">Safe & Reliable</h3>
              <p className="responsive-text-base text-gray-600">
                Modern vehicles with comprehensive insurance coverage
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="responsive-text-xl font-semibold mb-3">Punctual Service</h3>
              <p className="responsive-text-base text-gray-600">
                On-time departures and arrivals, every time
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="responsive-text-xl font-semibold mb-3">UNESCO Expertise</h3>
              <p className="text-gray-600">
                Specialized knowledge about the World Heritage site
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* UNESCO Information */}
      <div id="unesco-info">
        <UNESCOInfo />
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Škocjan Shuttle Service</h3>
            <p className="text-gray-400 mb-6">
              Your gateway to Slovenia's UNESCO World Heritage wonder
            </p>
            <div className="flex justify-center space-x-6">
              <a href="mailto:skocjanshuttle@gmail.com" className="text-gray-400 hover:text-white">
                Contact Us
              </a>
              <a href="/privacy" className="text-gray-400 hover:text-white">
                Privacy Policy
              </a>
              <a href="/terms" className="text-gray-400 hover:text-white">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}