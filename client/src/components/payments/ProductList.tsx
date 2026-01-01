import React from 'react';
import { Car, Clock, Users } from 'lucide-react';

export default function ProductList() {
  const handleBookService = (serviceId: string) => {
    window.location.href = `/booking?service=${serviceId}`;
  };
  const services = [
    {
      id: 'private-trieste-oneway',
      name: 'Private Shuttle from Trieste',
      description: 'Direct private transfer with professional driver, perfect for families or groups',
      price: '€90',
      returnPrice: '€45',
      duration: '40 minutes',
      maxPassengers: 8,
      features: ['Door-to-door service', 'Professional driver', 'Comfortable vehicle', 'Return trip 50% off']
    },
    {
      id: 'private-ljubljana-oneway',
      name: 'Private Shuttle from Ljubljana',
      description: 'Premium service from Slovenia\'s capital city with airport pickup available',
      price: '€150',
      returnPrice: '€75',
      duration: '90 minutes',
      maxPassengers: 8,
      features: ['Airport pickup available', 'Scenic route', 'Local insights', 'Return trip 50% off']
    },
    {
      id: 'private-koper-oneway',
      name: 'Private Shuttle from Koper',
      description: 'Convenient shuttle service from Slovenia\'s coastal city',
      price: '€80',
      returnPrice: '€40',
      duration: '35 minutes',
      maxPassengers: 8,
      features: ['Port pickup available', 'Coastal views', 'Professional service', 'Return trip 50% off']
    },
    {
      id: 'private-divaca-oneway',
      name: 'Private Shuttle from Divača',
      description: 'Short transfer from the nearest train station to Škocjan Caves',
      price: '€60',
      returnPrice: '€30',
      duration: '10 minutes',
      maxPassengers: 8,
      features: ['Train station pickup', 'Quick transfer', 'Local knowledge', 'Return trip 50% off']
    }
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {services.map((service) => (
        <div key={service.id} className="glass-card rounded-2xl p-8 hover:shadow-2xl transition-all duration-200">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center mb-3">
                <Car className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>
            </div>
          </div>

          {/* Service Details */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center text-gray-700">
              <Clock className="w-4 h-4 mr-2 text-gray-500" />
              <span className="text-sm">{service.duration}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <Users className="w-4 h-4 mr-2 text-gray-500" />
              <span className="text-sm">Up to {service.maxPassengers}</span>
            </div>
          </div>

          {/* Features */}
          <div className="mb-6">
            <ul className="space-y-2">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Pay Later Note */}
          <div className="mb-6 p-3 bg-blue-50 border border-blue-100 rounded-lg">
            <p className="text-sm text-blue-700 font-medium">
              Reserve Now and Pay Later - Secure your spot while staying flexible
            </p>
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-600">{service.price}</div>
              <div className="text-sm text-gray-500">One way</div>
              <div className="text-lg font-semibold text-green-600 mt-1">
                Return: {service.returnPrice}
              </div>
              <div className="text-xs text-green-500">50% off return trip</div>
            </div>
            <button
              type="button"
              onClick={() => handleBookService(service.id)}
              className="gradient-bg text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
            >
              Book Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}