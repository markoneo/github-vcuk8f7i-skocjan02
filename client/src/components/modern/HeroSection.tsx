import React from 'react';
import { ArrowRight, MapPin, Clock, Users } from 'lucide-react';

export default function HeroSection() {
  const handleBookNow = () => {
    window.location.href = '/booking';
  };

  return (
    <section className="relative min-h-screen flex items-center hero-pattern">
      <div className="absolute inset-0 bg-gradient-to-br from-white/95 to-white/90 pointer-events-none"></div>
      
      <div className="relative z-20 container mx-auto px-4 pt-32 pb-20 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* UNESCO Badge */}
          <div className="unesco-badge mb-8">
            <MapPin className="w-4 h-4 mr-2" />
            UNESCO World Heritage Site Transport
          </div>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Škocjan Caves</span>
            <br />
            <span className="text-gray-900">Shuttle Service</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience seamless transport to one of the world's most spectacular 
            underground wonders. Professional, comfortable, and reliable service 
            to Slovenia's natural treasure.
          </p>
          
          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="glass-card rounded-2xl p-6">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">40 Minutes</h3>
              <p className="text-gray-600 text-sm">From major cities</p>
            </div>
            
            <div className="glass-card rounded-2xl p-6">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Private Service</h3>
              <p className="text-gray-600 text-sm">Exclusive comfort</p>
            </div>
            
            <div className="glass-card rounded-2xl p-6">
              <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Return Discounts</h3>
              <p className="text-gray-600 text-sm">50% off return trips</p>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              type="button"
              onClick={handleBookNow}
              className="gradient-bg text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-200 flex items-center cursor-pointer"
            >
              Book Your Journey
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>

            <a href="#unesco-info" className="bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-200">
              Learn About Škocjan Caves
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}