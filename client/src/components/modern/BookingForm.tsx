import React, { useState } from 'react';
import { Calendar, Clock, Users, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'wouter';
import emailjs from '@emailjs/browser';

interface BookingFormProps {
  preSelectedService?: string;
}

export default function BookingForm({ preSelectedService }: BookingFormProps) {
  const [formData, setFormData] = useState({
    service: preSelectedService || '',
    tripType: 'oneway', // 'oneway' or 'return'
    date: '',
    time: '',
    returnTime: '',
    passengers: 1,
    pickupLocation: '',
    phone: '',
    email: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // For now, allow booking without authentication
  // This can be updated later to require authentication if needed
  const user = { id: 'guest', name: 'Guest User' };

  const services = [
    { id: 'private-trieste-oneway', name: 'Private Shuttle from Trieste', price: '€90', returnPrice: '€45', duration: '40 min' },
    { id: 'private-ljubljana-oneway', name: 'Private Shuttle from Ljubljana', price: '€150', returnPrice: '€75', duration: '90 min' },
    { id: 'private-koper-oneway', name: 'Private Shuttle from Koper', price: '€80', returnPrice: '€40', duration: '35 min' },
    { id: 'private-divaca-oneway', name: 'Private Shuttle from Divača', price: '€60', returnPrice: '€30', duration: '10 min' }
  ];

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Use hardcoded public key temporarily to fix the issue
      const publicKey = '8U8OWM9sgXnf_lqCY';
      console.log('Using public key:', publicKey);
      
      if (!publicKey) {
        throw new Error('EmailJS public key not found');
      }

      const selectedService = getSelectedService();
      const totalPrice = getTotalPrice();
      
      // Prepare email template parameters - using common variable names
      const templateParams = {
        // Basic booking info
        service: selectedService?.name || 'N/A',
        service_name: selectedService?.name || 'N/A',
        trip_type: formData.tripType,
        triptype: formData.tripType,
        
        // Date and time
        date: formData.date,
        departure_date: formData.date,
        time: formData.time,
        departure_time: formData.time,
        return_time: formData.returnTime || 'N/A',
        returntime: formData.returnTime || 'N/A',
        
        // Passenger info
        passengers: formData.passengers.toString(),
        passenger_count: formData.passengers.toString(),
        
        // Location
        pickup: formData.pickupLocation,
        pickup_location: formData.pickupLocation,
        location: formData.pickupLocation,
        
        // Customer details
        name: 'Guest Customer',
        customer_name: 'Guest Customer',
        email: formData.email,
        customer_email: formData.email,
        phone: formData.phone,
        customer_phone: formData.phone,
        phone_number: formData.phone,
        
        // Additional info
        notes: formData.notes || 'No additional notes',
        message: formData.notes || 'No additional notes',
        
        // Price
        price: `€${totalPrice}`,
        total_price: `€${totalPrice}`,
        total: `€${totalPrice}`,
        
        // Booking timestamp
        booking_date: new Date().toLocaleDateString('en-GB'),
        booking_time: new Date().toLocaleTimeString('en-GB'),
        timestamp: new Date().toLocaleString('en-GB')
      };

      console.log('Sending email with params:', templateParams);

      // Send email using EmailJS with public key parameter
      const result = await emailjs.send(
        'service_k64n56r',
        'template_w7qkor9', 
        templateParams,
        publicKey  // Pass public key as fourth parameter
      );

      console.log('EmailJS result:', result);

      if (result.status === 200) {
        setIsSubmitting(false);
        showSuccessModal();
        resetForm();
      } else {
        throw new Error(`Email sending failed with status: ${result.status}`);
      }
    } catch (error) {
      console.error('Error sending booking email:', error);
      setIsSubmitting(false);
      showErrorModal();
    }
  };

  const resetForm = () => {
    setFormData({
      service: '',
      tripType: 'oneway',
      date: '',
      time: '',
      returnTime: '',
      passengers: 1,
      pickupLocation: '',
      phone: '',
      email: '',
      notes: ''
    });
  };

  const showSuccessModal = () => {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
      <div class="bg-white rounded-3xl p-8 max-w-md w-full text-center">
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 class="text-2xl font-bold text-gray-900 mb-4">Booking Request Sent!</h3>
        <p class="text-gray-600 mb-6">Thank you for your booking request. We will contact you shortly to confirm your shuttle service.</p>
        
        <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 text-left">
          <h4 class="font-semibold text-blue-900 mb-3">We'll reach out via:</h4>
          <div class="space-y-2 text-sm">
            <div class="flex items-center text-blue-800">
              <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              <span>Email: <strong>skocjanshuttle@gmail.com</strong></span>
            </div>
            <div class="flex items-center text-blue-800">
              <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
              </svg>
              <span>WhatsApp: <strong>+386 70 832 530</strong></span>
            </div>
          </div>
        </div>
        
        <button 
          onclick="this.parentElement.parentElement.remove()" 
          class="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
        >
          Perfect, thank you!
        </button>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  };

  const showErrorModal = () => {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
      <div class="bg-white rounded-3xl p-8 max-w-md w-full text-center">
        <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </div>
        <h3 class="text-2xl font-bold text-gray-900 mb-4">Booking Error</h3>
        <p class="text-gray-600 mb-6">We encountered an issue sending your booking request. Please contact us directly:</p>
        
        <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 text-left">
          <div class="space-y-2 text-sm">
            <div class="flex items-center text-blue-800">
              <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              <span>Email: <strong>skocjanshuttle@gmail.com</strong></span>
            </div>
            <div class="flex items-center text-blue-800">
              <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
              </svg>
              <span>WhatsApp: <strong>+386 70 832 530</strong></span>
            </div>
          </div>
        </div>
        
        <button 
          onclick="this.parentElement.parentElement.remove()" 
          class="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
        >
          I'll contact you directly
        </button>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Get pickup locations based on selected service
  const getPickupLocations = () => {
    const selectedService = getSelectedService();
    if (!selectedService) return [];

    if (selectedService.id.includes('trieste')) {
      return [
        'Trieste Train Station',
        'Hotel in Trieste (specify in notes)',
        'Trieste Port',
        'Other location in Trieste (specify in notes)'
      ];
    } else if (selectedService.id.includes('ljubljana')) {
      return [
        'Ljubljana Train Station',
        'Ljubljana Airport',
        'Hotel in Ljubljana (specify in notes)', 
        'Ljubljana Bus Station',
        'Other location in Ljubljana (specify in notes)'
      ];
    } else if (selectedService.id.includes('koper')) {
      return [
        'Koper Train Station',
        'Hotel in Koper (specify in notes)',
        'Koper Port',
        'Other location in Koper (specify in notes)'
      ];
    } else if (selectedService.id.includes('divaca')) {
      return [
        'Divača Train Station',
        'Hotel in Divača (specify in notes)',
        'Other location in Divača (specify in notes)'
      ];
    }
    return [];
  };

  // Calculate total price based on service and trip type
  const getSelectedService = () => {
    return services.find(s => s.id === formData.service);
  };

  const getTotalPrice = () => {
    const selectedService = getSelectedService();
    if (!selectedService) return 0;
    
    const oneWayPrice = parseInt(selectedService.price.replace('€', ''));
    const returnPrice = parseInt(selectedService.returnPrice.replace('€', ''));
    
    if (formData.tripType === 'return') {
      return oneWayPrice + returnPrice;
    }
    return oneWayPrice;
  };

  // Allow guest bookings for now - authentication can be added later if needed

  return (
    <div className="max-w-3xl mx-auto">
      <div className="glass-card rounded-3xl p-6 md:p-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 text-center">
          Book Your Shuttle to Škocjan Caves
        </h2>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8 mt-6">
          <div className="flex items-center gap-2 text-sm md:text-base">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">1</div>
              <span className="ml-2 font-medium text-gray-700 hidden sm:inline">Trip Details</span>
            </div>
            <svg className="w-4 h-4 text-gray-400 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gray-300 text-white flex items-center justify-center font-semibold">2</div>
              <span className="ml-2 font-medium text-gray-500 hidden sm:inline">Contact Info</span>
            </div>
            <svg className="w-4 h-4 text-gray-400 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gray-300 text-white flex items-center justify-center font-semibold">3</div>
              <span className="ml-2 font-medium text-gray-500 hidden sm:inline">Confirmation</span>
            </div>
          </div>
        </div>

        {/* Cave Tickets Notice - Smaller & Less Prominent */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-6 text-sm">
          <div className="flex items-start">
            <svg className="w-4 h-4 text-gray-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
            </svg>
            <div>
              <span className="text-gray-700 font-medium">Cave tickets sold separately.</span>
              <a
                href="https://park-skocjanske-jame.mojekarte.si/si/celotna-ponudba.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 ml-1 underline transition-colors"
              >
                Buy here
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* SECTION 1: TRIP TYPE */}
          <div className="bg-white border-2 border-blue-100 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold mr-3">1</div>
              Trip Type
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all ${
                formData.tripType === 'oneway'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}>
                <input
                  type="radio"
                  name="tripType"
                  value="oneway"
                  checked={formData.tripType === 'oneway'}
                  onChange={(e) => handleInputChange('tripType', e.target.value)}
                  className="mt-1 text-blue-600 focus:ring-blue-500"
                />
                <div className="ml-3">
                  <div className="font-bold text-gray-900">One Way</div>
                  <div className="text-sm text-gray-600 mt-1">Single journey</div>
                </div>
              </label>
              <label className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all ${
                formData.tripType === 'return'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}>
                <input
                  type="radio"
                  name="tripType"
                  value="return"
                  checked={formData.tripType === 'return'}
                  onChange={(e) => handleInputChange('tripType', e.target.value)}
                  className="mt-1 text-blue-600 focus:ring-blue-500"
                />
                <div className="ml-3">
                  <div className="font-bold text-gray-900">Return Trip</div>
                  <div className="text-sm text-green-600 font-semibold mt-1">Round trip (better value)</div>
                </div>
              </label>
            </div>
          </div>

          {/* SECTION 2: PICKUP & DROP-OFF */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <MapPin className="w-6 h-6 text-blue-600 mr-2" />
              Pickup & Drop-off
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  From (Pickup Location)
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => handleInputChange('service', e.target.value)}
                  className="form-select w-full"
                  required
                >
                  <option value="">Select your starting point</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name.replace('Private Shuttle from ', '')} - {service.price} one way ({service.duration})
                    </option>
                  ))}
                </select>
              </div>

              {formData.service && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Exact Pickup Point
                  </label>
                  <select
                    value={formData.pickupLocation}
                    onChange={(e) => handleInputChange('pickupLocation', e.target.value)}
                    className="form-select w-full"
                    required
                  >
                    <option value="">Choose pickup point</option>
                    {getPickupLocations().map((location, index) => (
                      <option key={index} value={location}>{location}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-2">e.g., Trieste Train Station, Hotel name</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  To (Destination)
                </label>
                <div className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-700 font-medium">
                  Škocjan Caves UNESCO Site
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: DATE & TIME */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Calendar className="w-6 h-6 text-blue-600 mr-2" />
              Date & Time
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Departure Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="form-input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Departure Time
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  className="form-select w-full"
                  required
                >
                  <option value="">Select time</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Return Time (only show if return trip selected) */}
            {formData.tripType === 'return' && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Clock className="inline w-4 h-4 mr-1" />
                    Return Time (Same Day)
                  </label>
                  <select
                    value={formData.returnTime}
                    onChange={(e) => handleInputChange('returnTime', e.target.value)}
                    className="form-select w-full sm:w-64"
                    required
                  >
                    <option value="">Select return time</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 4: PASSENGERS */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Users className="w-6 h-6 text-blue-600 mr-2" />
              Passengers
            </h3>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => formData.passengers > 1 && handleInputChange('passengers', formData.passengers - 1)}
                className="w-12 h-12 rounded-xl border-2 border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed font-bold text-xl transition-all"
                disabled={formData.passengers <= 1}
              >
                -
              </button>

              <div className="flex-1 text-center">
                <div className="text-3xl font-bold text-gray-900">{formData.passengers}</div>
                <div className="text-sm text-gray-600">{formData.passengers === 1 ? 'Passenger' : 'Passengers'}</div>
              </div>

              <button
                type="button"
                onClick={() => formData.passengers < 8 && handleInputChange('passengers', formData.passengers + 1)}
                className="w-12 h-12 rounded-xl border-2 border-blue-600 bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-30 disabled:cursor-not-allowed font-bold text-xl transition-all"
                disabled={formData.passengers >= 8}
              >
                +
              </button>
            </div>
            <p className="text-xs text-gray-500 text-center mt-3">Maximum 8 passengers per shuttle</p>
          </div>

          {/* SECTION 5: CONTACT DETAILS */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Mail className="w-6 h-6 text-blue-600 mr-2" />
              Contact Details
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Mail className="inline w-4 h-4 mr-1" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your@email.com"
                  className="form-input w-full"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Confirmation will be sent here</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Phone className="inline w-4 h-4 mr-1" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+386 XX XXX XXX"
                  className="form-input w-full"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">For driver coordination</p>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Additional Notes {formData.pickupLocation?.includes('Hotel') || formData.pickupLocation?.includes('Other') ? '(Required)' : '(Optional)'}
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              placeholder={
                formData.pickupLocation?.includes('Hotel')
                  ? "Please specify hotel name and full address..."
                  : formData.pickupLocation?.includes('Other')
                  ? "Please specify exact pickup address..."
                  : "Special requests, luggage, accessibility needs, etc."
              }
              rows={3}
              className="form-input resize-none w-full"
              required={formData.pickupLocation?.includes('Hotel') || formData.pickupLocation?.includes('Other')}
            />
            {(formData.pickupLocation?.includes('Hotel') || formData.pickupLocation?.includes('Other')) && (
              <p className="text-sm text-blue-600 mt-2 flex items-start">
                <svg className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                </svg>
                Please provide the exact hotel name and address, or specific pickup location details.
              </p>
            )}
          </div>

          {/* Price Summary */}
          {formData.service && (
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-blue-900 mb-4 text-lg">Booking Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-800">Service:</span>
                  <span className="font-semibold text-blue-900 text-right">{getSelectedService()?.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-800">Trip Type:</span>
                  <span className="font-semibold text-blue-900 capitalize">{formData.tripType === 'oneway' ? 'One Way' : 'Return Trip'}</span>
                </div>
                {formData.tripType === 'return' && (
                  <div className="text-sm text-green-800 bg-green-50 rounded-lg p-3 border border-green-200">
                    <div className="flex justify-between">
                      <span>One way:</span>
                      <span className="font-semibold">{getSelectedService()?.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Return (50% off):</span>
                      <span className="font-semibold">{getSelectedService()?.returnPrice}</span>
                    </div>
                  </div>
                )}
                <div className="border-t-2 border-blue-300 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-blue-900">Total Price:</span>
                    <span className="text-3xl font-bold text-blue-900">€{getTotalPrice()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reassurance Banner */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-green-800">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span className="font-medium">Instant email confirmation</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
                </svg>
                <span className="font-medium">Secure booking</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                </svg>
                <span className="font-medium">Fixed price – no hidden fees</span>
              </div>
            </div>
          </div>

          {/* Payment Note */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800 text-center">
              A payment link will be sent to you. Please ensure your payment is completed at least 48 hours before pickup to secure your booking.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed font-bold shadow-lg hover:shadow-xl transition-all"
          >
            {isSubmitting ? 'Submitting Your Request...' : 'Reserve Your Shuttle'}
          </button>
        </form>
      </div>
    </div>
  );
}