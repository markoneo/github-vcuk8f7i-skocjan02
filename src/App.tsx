import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  User, 
  Tag, 
  Home, 
  Calendar, 
  Clock3, 
  Minus, 
  Plus, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter, 
  RefreshCw,
  Car,
  MapPinned,
  Check,
  ChevronDown,
  X,
  Building,
  Ticket,
  Menu,
  CloudSun,
  Heart,
  Star,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { sendBookingEmail, sendQuoteEmail } from './emailService';
import { loadStripe } from '@stripe/stripe-js';
import CartoonButton from './components/CartoonButton';
import CartoonBanner from './components/CartoonBanner';
import CartoonCard from './components/CartoonCard';

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function App() {
  // Form state
  const [formStep, setFormStep] = useState(1); // Step 1 or Step 2
  const [pickupLocation, setPickupLocation] = useState('');
  const [userName, setUserName] = useState(''); // New field for user's name
  const [phoneNumber, setPhoneNumber] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [vehicleType, setVehicleType] = useState('private');
  const [price, setPrice] = useState(120);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Quote request modal state
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [quoteAddress, setQuoteAddress] = useState('');
  const [quotePeople, setQuotePeople] = useState(1);
  const [quoteDate, setQuoteDate] = useState('');
  const [quoteTime, setQuoteTime] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [isQuoteSubmitting, setIsQuoteSubmitting] = useState(false);

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Location options
  const pickupLocations = [
    'Trieste port',
    'Trieste train station',
    'Ljubljana',
    'Divača train station',
    'Koper bus station'
  ];

  // Time slots
  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', 
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '14:00'
  ];
  
  // Handle passenger count changes
  const decrementPassengers = () => {
    if (passengers > 1) {
      setPassengers(passengers - 1);
    }
  };
  
  const incrementPassengers = () => {
    // Only allow up to 8 passengers for private shuttle
    if (vehicleType === 'private' && passengers < 8) {
      setPassengers(passengers + 1);
    } else if (vehicleType === 'shared') {
      setPassengers(passengers + 1);
    }
  };

  // Handle quote passenger count changes
  const decrementQuotePassengers = () => {
    if (quotePeople > 1) {
      setQuotePeople(quotePeople - 1);
    }
  };
  
  const incrementQuotePassengers = () => {
    setQuotePeople(quotePeople + 1);
  };
  
  // Update price based on selections
  useEffect(() => {
    if (vehicleType === 'private') {
      setPrice(120); // Fixed price for private shuttle
    } else {
      // Check for specific locations
      if (pickupLocation === 'Divača train station') {
        // €15 per seat for Divača train station
        setPrice(15 * passengers);
      } else if (pickupLocation === 'Ljubljana') {
        // €45 per seat for Ljubljana (updated from €35)
        setPrice(45 * passengers);
      } else {
        // €25 per seat for other locations
        setPrice(25 * passengers);
      }
    }
  }, [vehicleType, passengers, pickupLocation]);

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-EU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [mobileMenuOpen]);

  // Scroll to booking form
  const scrollToBookingForm = () => {
    const bookingSection = document.getElementById('booking-form');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Go to next step in the form
  const handleNextStep = (e) => {
    e.preventDefault();
    
    // Validate step 1 fields
    if (!pickupLocation) {
      alert('Please select a pick-up location');
      return;
    }
    
    // Move to step 2
    setFormStep(2);
  };

  // Go back to first step
  const handleBackStep = () => {
    setFormStep(1);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!pickupLocation || !date || !time || !phoneNumber || !userName) {
      alert('Please fill in all required fields');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(false);
    setErrorMessage('');
    
    try {
      // Send email with booking details
      const result = await sendBookingEmail({
        pickupLocation,
        phoneNumber,
        date: formatDate(date),
        time,
        passengers,
        vehicleType,
        price,
        userName
      });
      
      if (result.success) {
        // Show success message first
        setSubmitSuccess(true);
        
        // Then handle Stripe checkout
        try {
          // Load Stripe instance
          const stripe = await stripePromise;
          
          if (!stripe) {
            throw new Error('Stripe failed to initialize');
          }
          
          // Determine which price ID to use based on the type of shuttle and location
          let priceId = '';
          
          if (vehicleType === 'private') {
            // Standard car service
            priceId = 'price_1QoXXjRwxAqRhEhwsSoyuS5h';
          } else {
            // Per-person pricing based on location
            if (pickupLocation === 'Divača train station') {
              priceId = 'price_1QsQ12RwxAqRhEhwhuvxGQyH'; // Using a nearby price point
            } else if (pickupLocation === 'Ljubljana') {
              priceId = 'price_1QZv1KRwxAqRhEhwKyztg2OX'; // Zagreb Airport to Ljubljana (closest match)
            } else {
              priceId = 'price_1QoXXjRwxAqRhEhwsSoyuS5h'; // Standard car
            }
          }
          
          // Custom success URL with booking details
          const successUrl = `${window.location.origin}/payment-success?pickup=${encodeURIComponent(pickupLocation)}&date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}&passengers=${passengers}&name=${encodeURIComponent(userName)}`;
          const cancelUrl = `${window.location.origin}/payment-canceled`;
          
          console.log('Attempting Stripe checkout with:', {
            priceId,
            successUrl,
            cancelUrl
          });
          
          // Direct Stripe checkout
          setTimeout(async () => {
            const { error } = await stripe.redirectToCheckout({
              lineItems: [{ price: priceId, quantity: 1 }],
              mode: 'payment',
              successUrl,
              cancelUrl
            });
            
            if (error) {
              console.error('Stripe checkout error:', error);
              setErrorMessage(`Payment error: ${error.message}`);
            }
          }, 1500);
        } catch (checkoutError) {
          console.error('Error redirecting to checkout:', checkoutError);
          setErrorMessage(`Payment processing error: ${checkoutError.message || 'Unknown error'}`);
          
          // Reset form fields but keep success message
          setPhoneNumber('');
          setDate('');
          setTime('');
          setPassengers(1);
          setVehicleType('private');
          setUserName('');
          setFormStep(1);
        }
      } else {
        setSubmitError(true);
        setErrorMessage('Failed to send booking information. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(true);
      setErrorMessage(`Error: ${error.message || 'An unknown error occurred'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle quote form submission
  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!quoteAddress || !quoteDate || !quoteTime || !quoteEmail || !quotePhone) {
      alert('Please fill in all required fields');
      return;
    }
    
    setIsQuoteSubmitting(true);
    
    try {
      // Send email with quote request details
      const result = await sendQuoteEmail({
        quoteAddress,
        quoteEmail,
        quotePhone,
        quoteDate: formatDate(quoteDate),
        quoteTime,
        quotePeople
      });
      
      if (result.success) {
        // Show confirmation message
        setQuoteSubmitted(true);
        
        // Reset form after 5 seconds and close modal
        setTimeout(() => {
          setQuoteSubmitted(false);
          setShowQuoteModal(false);
          setQuoteAddress('');
          setQuotePeople(1);
          setQuoteDate('');
          setQuoteTime('');
          setQuoteEmail('');
          setQuotePhone('');
        }, 5000);
      } else {
        alert('Failed to submit quote request. Please try again later.');
      }
    } catch (error) {
      console.error('Error submitting quote form:', error);
      alert('An error occurred. Please try again later.');
    } finally {
      setIsQuoteSubmitting(false);
    }
  };

  // Toggle mobile menu with stopPropagation to prevent immediate closing
  const toggleMobileMenu = (e) => {
    e.stopPropagation();
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <header className="sticky top-0 bg-white border-b-4 border-black z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <div className="relative">
              <img src="/favicon.png" alt="Škocjan Shuttle Logo" className="h-14 sm:h-20" />
              <div className="absolute -right-2 -top-2 w-6 h-6 bg-accent-300 rounded-full border-2 border-black"></div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="font-bubble hover:text-primary-500 transition-colors">Home</Link>
            <a href="#services" className="font-bubble hover:text-primary-500 transition-colors">Services</a>
            <a href="#about" className="font-bubble hover:text-primary-500 transition-colors">About</a>
            <Link to="/caves" className="font-bubble hover:text-primary-500 transition-colors">Škocjan Caves</Link>
            <a href="#contact" className="font-bubble hover:text-primary-500 transition-colors">Contact</a>
          </nav>
          
          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cartoon-button bg-accent-500 text-black px-6 py-2 font-bold hover:brightness-105 transition flex items-center"
            >
              <Ticket className="mr-2 h-5 w-5" />
              Buy Cave Tickets
            </a>
            <CartoonButton color="bg-primary-500">
              Book Now
            </CartoonButton>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button 
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg bg-primary-100 border-2 border-black text-black hover:bg-primary-200"
              aria-label="Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t-4 border-black py-3 px-4 shadow-cartoon">
            <nav className="flex flex-col space-y-3">
              <Link to="/" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <a href="#services" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#about" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>About</a>
              <Link to="/caves" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>Škocjan Caves</Link>
              <a href="#contact" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              
              <div className="flex flex-col space-y-2 pt-2 border-t-4 border-black">
                <a 
                  href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="cartoon-button bg-accent-500 text-black py-2 font-bold hover:brightness-105 transition flex items-center justify-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Ticket className="mr-2 h-5 w-5" />
                  Buy Cave Tickets
                </a>
                <CartoonButton
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToBookingForm();
                  }}
                >
                  Book Now
                </CartoonButton>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section 
        className="relative py-16 md:py-24 lg:py-32 overflow-hidden" 
        style={{ 
          backgroundImage: "url('/93eb693e413b89e7681c93075c340165.jpg')",
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        {/* Semi-transparent overlay to ensure text readability - reduced opacity */}
        <div className="absolute inset-0 bg-black opacity-20"></div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-accent-50 transform -skew-y-3"></div>
        <div className="absolute top-10 right-10 animate-bounce-slow">
          <div className="cloud-shape bg-white bg-opacity-90 w-24 h-16 flex items-center justify-center">
            <CloudSun size={28} className="text-accent-500" />
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-3xl cartoon-border bg-white bg-opacity-60 p-6 sm:p-8 -rotate-1 shadow-cartoon-xl border-4 border-black">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bubble text-primary-600 mb-4 sm:mb-6 rotate-1">
              Škocjan Caves Adventure!
            </h1>
            <p className="text-lg sm:text-xl mb-6 sm:mb-8 rotate-1 text-gray-800">
              Hop on our fun shuttle for an exciting journey to Slovenia's amazing UNESCO World Heritage site!
            </p>
            <div className="flex flex-col space-y-4 rotate-1">
              <CartoonButton
                color="bg-primary-500"
                className="text-lg w-full"
                onClick={scrollToBookingForm}
              >
                Book Your Transfer
              </CartoonButton>
              <a 
                href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cartoon-button bg-accent-500 text-black py-3 px-6 font-bold hover:brightness-105 inline-flex items-center justify-center text-lg w-full"
              >
                <Ticket className="mr-2 h-5 w-5" />
                Buy Cave Tickets
              </a>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary-300 rounded-full border-2 border-black"></div>
            <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-accent-300 rounded-full border-2 border-black"></div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-12 sm:py-16" id="booking-form">
        <div className="container mx-auto px-4">
          <CartoonBanner text="Book Your Round-Trip Transfer" />
          
          <p className="text-base sm:text-lg text-center text-gray-700 mb-8 sm:mb-12 max-w-3xl mx-auto">
            Plan your visit to the magnificent Škocjanske Caves with our fun and reliable 
            round-trip transfer service. We'll take you there and bring you back with a smile!
          </p>

          <div className="cartoon-border bg-white p-6 sm:p-10 max-w-4xl mx-auto">
            <div className="cloud-shape flex items-center justify-center mb-8 sm:mb-10 bg-accent-50 py-3 sm:py-4 px-4 sm:px-8 max-w-md mx-auto border-4 border-black">
              <RefreshCw className="text-primary-500 mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-primary-700 font-bubble text-sm sm:text-base">Includes return transfer to your original pick-up location!</span>
            </div>

            {submitSuccess ? (
              <div className="text-center py-8">
                <div className="mx-auto w-20 h-20 bg-secondary-100 rounded-full border-4 border-black flex items-center justify-center mb-4 animate-bounce-slow">
                  <Check size={36} className="text-secondary-600" />
                </div>
                <h3 className="text-xl font-bubble mb-2">Booking Confirmed!</h3>
                <p className="text-gray-700 mb-6 max-w-md mx-auto">
                  Thank you for your booking. We've received your request and will contact you shortly to confirm the details.
                </p>
                {errorMessage && (
                  <div className="mb-6 p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm max-w-md mx-auto border-2 border-yellow-200">
                    {errorMessage}
                  </div>
                )}
                <CartoonButton
                  onClick={() => {
                    setSubmitSuccess(false);
                    setFormStep(1);
                  }}
                  color="bg-primary-500"
                >
                  Make Another Booking
                </CartoonButton>
              </div>
            ) : (
              <div>
                {formStep === 1 ? (
                  <form onSubmit={handleNextStep}>
                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                      <div>
                        <label className="block font-bubble text-gray-700 mb-2 sm:mb-3">Pick-up Location</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                          <div 
                            className="relative w-full"
                            onBlur={() => setTimeout(() => setShowLocationDropdown(false), 200)}
                          >
                            <input 
                              type="text" 
                              placeholder="Enter pick-up location"
                              value={pickupLocation}
                              onChange={(e) => setPickupLocation(e.target.value)}
                              onClick={() => setShowLocationDropdown(true)}
                              className="cartoon-input w-full pl-12 pr-10 py-3 sm:py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
                            />
                            <ChevronDown 
                              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                              size={20}
                              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                            />
                            
                            {showLocationDropdown && (
                              <div className="absolute z-10 w-full mt-1 bg-white border-4 border-black rounded-xl shadow-cartoon-lg">
                                {pickupLocations.map((location, index) => (
                                  <div
                                    key={index}
                                    className="px-4 py-3 hover:bg-primary-50 cursor-pointer first:rounded-t-lg last:rounded-b-lg border-b-2 last:border-b-0 border-black"
                                    onClick={() => {
                                      setPickupLocation(location);
                                      setShowLocationDropdown(false);
                                    }}
                                  >
                                    {location}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bubble text-gray-700 mb-2 sm:mb-3">Drop-off Location</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                          <input 
                            type="text" 
                            value="Škocjanske Caves, Slovenia"
                            disabled
                            className="w-full pl-12 pr-4 py-3 sm:py-4 border-4 border-black bg-gray-50 rounded-xl text-gray-600"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex justify-center">
                      <CartoonButton
                        type="submit"
                        color="bg-primary-500"
                        className="px-10"
                      >
                        Next <ArrowRight className="ml-2" size={20} />
                      </CartoonButton>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                      <div>
                        <label className="block font-bubble text-gray-700 mb-2 sm:mb-3">Your Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                          <input 
                            type="text" 
                            placeholder="Enter your full name"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="cartoon-input w-full pl-12 pr-4 py-3 sm:py-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block font-bubble text-gray-700 mb-2 sm:mb-3">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                          <input 
                            type="tel" 
                            placeholder="Enter full number with country code"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="cartoon-input w-full pl-12 pr-4 py-3 sm:py-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-bubble text-gray-700 mb-2 sm:mb-3">Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                          <input 
                            type="date" 
                            placeholder="Select date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="cartoon-input w-full pl-12 pr-4 py-3 sm:py-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-bubble text-gray-700 mb-2 sm:mb-3">Time</label>
                        <div className="relative">
                          <Clock3 className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                          <select 
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="cartoon-input w-full pl-12 pr-4 py-3 sm:py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                            required
                          >
                            <option value="">Select time</option>
                            {timeSlots.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                          <ChevronDown 
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={20}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-bubble text-gray-700 mb-2 sm:mb-3">
                          Number of Passengers
                          {vehicleType === 'private' && (
                            <span className="text-sm text-gray-500 ml-2">(max 8 for private shuttle)</span>
                          )}
                        </label>
                        <div className="flex border-4 border-black rounded-xl overflow-hidden">
                          <button 
                            type="button"
                            onClick={decrementPassengers}
                            className="px-4 sm:px-5 py-3 sm:py-4 bg-primary-100 hover:bg-primary-200 transition-colors"
                          >
                            <Minus size={18} className="text-primary-700" />
                          </button>
                          <input 
                            type="text" 
                            value={passengers}
                            readOnly
                            className="w-full text-center py-3 sm:py-4 focus:outline-none font-bold"
                          />
                          <button 
                            type="button"
                            onClick={incrementPassengers}
                            disabled={vehicleType === 'private' && passengers >= 8}
                            className={`px-4 sm:px-5 py-3 sm:py-4 transition-colors ${vehicleType === 'private' && passengers >= 8 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-primary-100 hover:bg-primary-200'}`}
                          >
                            <Plus size={18} className={vehicleType === 'private' && passengers >= 8 ? 'text-gray-400' : 'text-primary-700'} />
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bubble text-gray-700 mb-2 sm:mb-3">Vehicle Type</label>
                        <div className="space-y-3 sm:space-y-4">
                          <div 
                            className={`border-4 ${vehicleType === 'shared' ? 'border-primary-500 bg-primary-50' : 'border-black'} rounded-xl p-3 sm:p-4 flex items-start hover:border-primary-300 hover:bg-primary-50 transition-all cursor-pointer`}
                            onClick={() => setVehicleType('shared')}
                          >
                            <input 
                              type="radio" 
                              name="vehicle" 
                              id="shared" 
                              checked={vehicleType === 'shared'} 
                              onChange={() => setVehicleType('shared')}
                              className="mt-1 mr-3 sm:mr-4 h-5 w-5" 
                            />
                            <div className="flex-1">
                              <label htmlFor="shared" className="font-bubble block mb-1">Shared Shuttle</label>
                              <p className="text-gray-500 text-xs sm:text-sm">Book individual seats, shared with other passengers</p>
                            </div>
                            <div className="text-primary-600 font-bubble text-sm sm:text-base whitespace-nowrap">From €15/seat</div>
                          </div>
                          <div 
                            className={`border-4 ${vehicleType === 'private' ? 'border-primary-500 bg-primary-50' : 'border-black'} rounded-xl p-3 sm:p-4 flex items-start hover:border-primary-300 hover:bg-primary-50 transition-all cursor-pointer`}
                            onClick={() => setVehicleType('private')}
                          >
                            <input 
                              type="radio" 
                              name="vehicle" 
                              id="private" 
                              checked={vehicleType === 'private'} 
                              onChange={() => setVehicleType('private')}
                              className="mt-1 mr-3 sm:mr-4 h-5 w-5" 
                            />
                            <div className="flex-1">
                              <label htmlFor="private" className="font-bubble block mb-1">Private Shuttle</label>
                              <p className="text-gray-500 text-xs sm:text-sm">Exclusive shuttle for up to 8 passengers</p>
                            </div>
                            <div className="text-primary-600 font-bubble text-sm sm:text-base whitespace-nowrap">From €120</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 sm:mt-10 cartoon-border bg-accent-50 p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                        <div className="mb-3 sm:mb-0">
                          <h3 className="text-lg sm:text-xl font-bubble text-gray-800">Estimated Price:</h3>
                          <p className="text-gray-500 text-sm">All taxes and fees included</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl sm:text-3xl font-bubble text-primary-600">€{price.toFixed(2)}</div>
                          <p className="text-gray-500 text-sm">Fixed price, no hidden costs</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <button
                        type="button"
                        onClick={handleBackStep}
                        className="cartoon-button bg-white text-primary-500 border-primary-500 font-bold py-3 sm:py-4 px-4 sm:px-6 text-base sm:text-lg flex items-center justify-center"
                      >
                        Back
                      </button>
                      <CartoonButton 
                        type="submit"
                        disabled={isSubmitting}
                        color="bg-primary-500"
                        className="flex-1 text-lg"
                      >
                        {isSubmitting ? 'Processing...' : 'Reserve Now'}
                      </CartoonButton>
                    </div>
                    
                    {submitError && (
                      <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-center border-2 border-red-200">
                        {errorMessage || 'There was an error processing your booking. Please try again or contact us directly.'}
                      </div>
                    )}
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quote Request Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="relative cartoon-border bg-white w-full max-w-lg mx-auto my-8">
            <div className="p-6 flex justify-between items-center border-b-4 border-black">
              <h3 className="text-xl font-bubble">Request a Custom Quote</h3>
              <button 
                onClick={() => setShowQuoteModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {!quoteSubmitted ? (
              <form onSubmit={handleQuoteSubmit} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                <p className="text-gray-700 mb-2">
                  Need a quote for a custom pick-up location? Fill in the details below and we'll get back to you shortly with an offer.
                </p>
                
                <div>
                  <label className="block font-bubble text-gray-700 mb-2">Hotel or Address</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="Enter your hotel name or address"
                      value={quoteAddress}
                      onChange={(e) => setQuoteAddress(e.target.value)}
                      className="cartoon-input w-full pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block font-bubble text-gray-700 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="email" 
                      placeholder="Enter your email address"
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                      className="cartoon-input w-full pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block font-bubble text-gray-700 mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="tel" 
                      placeholder="Enter full number with country code"
                      value={quotePhone}
                      onChange={(e) => setQuotePhone(e.target.value)}
                      className="cartoon-input w-full pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block font-bubble text-gray-700 mb-2">Number of Passengers</label>
                  <div className="flex border-4 border-black rounded-xl overflow-hidden">
                    <button 
                      type="button"
                      onClick={decrementQuotePassengers}
                      className="px-4 py-3 bg-primary-100 hover:bg-primary-200 transition-colors"
                    >
                      <Minus size={18} className="text-primary-700" />
                    </button>
                    <input 
                      type="text" 
                      value={quotePeople}
                      readOnly
                      className="w-full text-center py-3 focus:outline-none font-bold"
                    />
                    <button 
                      type="button"
                      onClick={incrementQuotePassengers}
                      className="px-4 py-3 bg-primary-100 hover:bg-primary-200 transition-colors"
                    >
                      <Plus size={18} className="text-primary-700" />
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block font-bubble text-gray-700 mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="date" 
                      value={quoteDate}
                      onChange={(e) => setQuoteDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="cartoon-input w-full pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block font-bubble text-gray-700 mb-2">Time</label>
                  <div className="relative">
                    <Clock3 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <select 
                      value={quoteTime}
                      onChange={(e) => setQuoteTime(e.target.value)}
                      className="cartoon-input w-full pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                      required
                    >
                      <option value="">Select time</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    <ChevronDown 
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                  </div>
                </div>
                
                <CartoonButton 
                  type="submit"
                  disabled={isQuoteSubmitting}
                  color="bg-primary-500"
                  className="w-full"
                >
                  {isQuoteSubmitting ? 'Processing...' : 'Request Quote'}
                </CartoonButton>
              </form>
            ) : (
              <div className="p-8 text-center">
                <div className="mx-auto w-20 h-20 bg-secondary-100 rounded-full border-4 border-black flex items-center justify-center mb-4 animate-bounce-slow">
                  <Check size={36} className="text-secondary-600" />
                </div>
                <h3 className="text-xl font-bubble mb-2">Thank You!</h3>
                <p className="text-gray-700 mb-6">
                  We've received your quote request and will get back to you shortly with an offer.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Why Choose Us Section */}
      <section id="services" className="py-12 sm:py-16 bg-secondary-50">
        <div className="container mx-auto px-4">
          <CartoonBanner text="Why Choose Our Service" color="bg-secondary-500" />
          
          <p className="text-base sm:text-lg text-center text-gray-700 mb-10 sm:mb-16 max-w-3xl mx-auto">
            We provide fun, reliable and comfortable transportation to make your journey to Škocjanske Caves an unforgettable adventure!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <CartoonCard 
              title="24/7 Availability" 
              icon={<Clock className="text-primary-500\" size={24} />}
              color="bg-white"
            >
              <p className="text-gray-700 text-sm sm:text-base">
                Our service operates around the clock to accommodate your schedule, regardless of when you need transportation.
              </p>
            </CartoonCard>

            <CartoonCard 
              title="Professional Drivers" 
              icon={<User className="text-primary-500\" size={24} />}
              color="bg-white"
            >
              <p className="text-gray-700 text-sm sm:text-base">
                Our experienced, English-speaking drivers ensure a safe and comfortable journey to your destination.
              </p>
            </CartoonCard>

            <CartoonCard 
              title="Fixed Prices" 
              icon={<Tag className="text-primary-500\" size={24} />}
              color="bg-white"
            >
              <p className="text-gray-700 text-sm sm:text-base">
                No surprises or hidden fees. The price you see is the price you pay, regardless of traffic or delays.
              </p>
            </CartoonCard>

            <CartoonCard 
              title="Door-to-Door Service" 
              icon={<Home className="text-primary-500\" size={24} />}
              color="bg-white"
            >
              <p className="text-gray-700 text-sm sm:text-base">
                We'll pick you up from your exact location and take you directly to the Škocjanske Caves entrance.
              </p>
            </CartoonCard>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 sm:py-16" id="about">
        <div className="container mx-auto px-4">
          <CartoonBanner text="How It Works" color="bg-accent-500" />
          
          <p className="text-base sm:text-lg text-center text-gray-700 mb-10 sm:mb-16 max-w-3xl mx-auto">
            Booking your transfer to Škocjanske Caves is simple, fun and straightforward!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CartoonCard 
              title="1. Book Online" 
              icon={<Calendar className="text-primary-500\" size={24} />}
              color="bg-accent-50"
            >
              <p className="text-gray-700 text-sm sm:text-base">
                Fill out our simple booking form with your trip details and receive instant confirmation.
              </p>
            </CartoonCard>

            <CartoonCard 
              title="2. Meet Your Driver" 
              icon={<Car className="text-primary-500\" size={24} />}
              color="bg-accent-50"
            >
              <p className="text-gray-700 text-sm sm:text-base">
                Your friendly driver will arrive at your location at the scheduled time, ready to assist you.
              </p>
            </CartoonCard>

            <CartoonCard 
              title="3. Enjoy Your Trip" 
              icon={<MapPinned className="text-primary-500\" size={24} />}
              color="bg-accent-50"
            >
              <p className="text-gray-700 text-sm sm:text-base">
                Relax and enjoy the comfortable ride to Škocjanske Caves, arriving refreshed and on time.
              </p>
            </CartoonCard>
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <a 
              href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cartoon-button bg-accent-500 text-black px-6 sm:px-8 py-3 font-bold hover:brightness-105 inline-flex items-center justify-center"
            >
              <Ticket className="mr-2 h-5 w-5" />
              Purchase Cave Tickets
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-600 text-white border-t-4 border-black py-10 sm:py-12" id="contact">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-accent-300" />
                  <span className="text-sm sm:text-base">+38670832530</span>
                </li>
                <li className="flex items-center">
                  <Mail className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-accent-300" />
                  <span className="text-sm sm:text-base">skocjanshuttle@gmail.com</span>
                </li>
                <li className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-accent-300" />
                  <span className="text-sm sm:text-base">Matavun, Slovenia</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Home</Link></li>
                <li><a href="#services" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Services</a></li>
                <li><a href="#about" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> About Us</a></li>
                <li><Link to="/caves" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Škocjan Caves</Link></li>
                <li><a href="#contact" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Contact</a></li>
                <li><a href="#" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Popular Destinations</h3>
              <ul className="space-y-2">
                <li><Link to="/transfers/ljubljana-to-skocjan" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Heart size={12} className="mr-1 text-accent-300" /> Ljubljana to Škocjanske Caves</Link></li>
                <li><Link to="/transfers/trieste-to-skocjan" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Heart size={12} className="mr-1 text-accent-300" /> Trieste to Škocjanske Caves</Link></li>
                <li><Link to="/transfers/divaca-to-skocjan" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Heart size={12} className="mr-1 text-accent-300" /> Divača to Škocjanske Caves</Link></li>
                <li><Link to="/transfers/koper-to-skocjan" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Heart size={12} className="mr-1 text-accent-300" /> Koper to Škocjanske Caves</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Follow Us</h3>
              <div className="flex space-x-4 mb-6 sm:mb-8">
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center">
                  <Facebook size={20} />
                </a>
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center">
                  <Instagram size={20} />
                </a>
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center">
                  <Twitter size={20} />
                </a>
              </div>

              <h3 className="text-lg sm:text-xl font-bubble mb-3 sm:mb-4">Buy Cave Tickets</h3>
              <a 
                href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cartoon-button bg-accent-500 text-black px-4 py-2 font-bold hover:brightness-105 flex items-center justify-center w-full"
              >
                <Ticket className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm sm:text-base">Official Ticket Site</span>
              </a>
            </div>
          </div>

          <div className="border-t-4 border-primary-700 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-accent-100">
            <p className="text-sm sm:text-base">© 2025 Škocjan Shuttle. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;