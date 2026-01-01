import React, { useState, useEffect } from 'react';
import { 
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
  Car,
  ChevronDown,
  X,
  Ticket,
  Menu,
  ArrowLeft,
  RefreshCw,
  Check,
  CloudSun,
  Heart,
  Star
} from 'lucide-react';
import { Link } from 'wouter';
import StructuredData from './components/StructuredData';
import { sendBookingEmail } from './emailService';
import CartoonButton from './components/CartoonButton';
import CartoonBanner from './components/CartoonBanner';
import CartoonCard from './components/CartoonCard';
import AnimatedCloud from './components/AnimatedCloud';
import AnimatedIcon from './components/AnimatedIcon';
import AnimatedBadge from './components/AnimatedBadge';



interface TransferRouteProps {
  location: string;
  distance: string;
  duration: string;
  price: number;
  privatePrice: number;
}

function TransferRoute({ location, distance, duration, price, privatePrice }: TransferRouteProps) {
  // Form state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [vehicleType, setVehicleType] = useState('private');
  const [totalPrice, setTotalPrice] = useState(privatePrice);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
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
  
  // Update price based on selections
  useEffect(() => {
    if (vehicleType === 'private') {
      setTotalPrice(privatePrice);
    } else {
      setTotalPrice(price * passengers);
    }
  }, [vehicleType, passengers, privatePrice, price]);

  // Format date for display
  const formatDate = (dateString: string) => {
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

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!date || !time || !phoneNumber) {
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
        location,
        phoneNumber,
        date: formatDate(date),
        time,
        passengers,
        vehicleType,
        totalPrice
      });
      
      if (result.success) {
        // Show success message and redirect to confirmation
        setSubmitSuccess(true);
        
        // Reset form fields
        setPhoneNumber('');
        setDate('');
        setTime('');
        setPassengers(1);
        setVehicleType('private');
        
        // Redirect to confirmation page after a short delay
        setTimeout(() => {
          window.location.href = `/booking-confirmation?location=${encodeURIComponent(location)}&date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}&passengers=${passengers}`;
        }, 2000);
      } else {
        setSubmitError(true);
        setErrorMessage('Failed to send booking information. Please try again.');
      }
    } catch (error: any) {
      console.error('Error submitting form:', error);
      setSubmitError(true);
      setErrorMessage(`Error: ${error?.message || 'An unknown error occurred'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle mobile menu with stopPropagation to prevent immediate closing
  const toggleMobileMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <StructuredData />
      {/* Navigation Bar */}
      <header className="sticky top-0 bg-white border-b-4 border-black z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <div className="relative">
              <img src="/favicon.png" alt="Škocjan Shuttle Logo" className="h-14 sm:h-20" />
              <div className="absolute -right-2 -top-2 w-6 h-6 bg-accent-300 rounded-full border-2 border-black animate-pulse-slow"></div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="font-bubble hover:text-primary-500 transition-colors">Home</Link>
            <Link to="/#services" className="font-bubble hover:text-primary-500 transition-colors">Services</Link>
            <Link to="/#about" className="font-bubble hover:text-primary-500 transition-colors">About</Link>
            <Link to="/caves" className="font-bubble hover:text-primary-500 transition-colors">Škocjan Caves</Link>
            <Link to="/#contact" className="font-bubble hover:text-primary-500 transition-colors">Contact</Link>
          </nav>
          
          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="cartoon-button bg-accent-500 text-black px-6 py-2 font-bold hover:brightness-105 transition flex items-center animate-pop-hover"
            >
              <Ticket className="mr-2 h-5 w-5" />
              Buy Cave Tickets
            </a>
            <Link to="/" className="cartoon-button bg-primary-500 text-white px-6 py-2 font-bold hover:brightness-105 transition animate-pop-hover">
              All Routes
            </Link>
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
          <div className="md:hidden bg-white border-t-4 border-black py-3 px-4 shadow-cartoon animate-pop">
            <nav className="flex flex-col space-y-3">
              <Link to="/" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/#services" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</Link>
              <Link to="/#about" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link to="/caves" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>Škocjan Caves</Link>
              <Link to="/#contact" className="font-bubble py-2 hover:text-primary-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              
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
                <Link 
                  to="/"
                  className="cartoon-button bg-primary-500 text-white py-2 font-bold hover:brightness-105 transition text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  All Routes
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Transfer Route Hero */}
      <section className="py-10 sm:py-16 bg-accent-50 relative">
        <AnimatedCloud 
          type="sun" 
          position="top-right" 
          animation="float" 
          size="medium"
        />
        
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-white mb-6 hover:text-white transition-colors cartoon-button bg-primary-500 px-3 py-1 animate-pop-hover">
            <ArrowLeft size={16} className="mr-2" />
            Back to all routes
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bubble text-primary-600 mb-4 speech-bubble inline-block p-4 animate-float">
                {location} to Škocjan Caves Transfer
              </h1>
              <div className="flex flex-wrap gap-4 mb-6">
                <AnimatedBadge 
                  text={distance}
                  color="bg-primary-100" 
                  textColor="text-primary-700" 
                  animation="pulse"
                  icon={<Car size={16} />}
                />
                <AnimatedBadge 
                  text={`${duration} travel time`}
                  color="bg-primary-100" 
                  textColor="text-primary-700" 
                  animation="pulse"
                />
                <AnimatedBadge 
                  text="Round-trip included"
                  color="bg-primary-100" 
                  textColor="text-primary-700" 
                  animation="pulse"
                  icon={<RefreshCw size={16} className="animate-spin-slow" />}
                />
              </div>
              <p className="text-gray-700 mb-6 cartoon-border bg-white p-4 rotate-1 animate-wobble">
                Book your fun and reliable round-trip transfer from {location} to Škocjan Caves! 
                Our friendly drivers will pick you up from your location in {location} and take you directly to 
                the entrance of Škocjan Caves. After your adventure, we'll bring you back to {location}!
              </p>
              
              <div className="mb-8 cartoon-border bg-white p-6 -rotate-1 animate-float">
                <h2 className="text-xl font-bubble mb-4 rotate-1">Transfer Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rotate-1">
                  <div className="bg-secondary-50 p-4 rounded-xl border-2 border-black">
                    <h3 className="font-bubble text-gray-800 mb-2">Shared Shuttle</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <div className="bg-primary-100 rounded-full p-1 mt-0.5 mr-2 border border-primary-300">
                          <div className="bg-primary-500 rounded-full w-2 h-2"></div>
                        </div>
                        <span className="text-sm">€{price} per person</span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-primary-100 rounded-full p-1 mt-0.5 mr-2 border border-primary-300">
                          <div className="bg-primary-500 rounded-full w-2 h-2"></div>
                        </div>
                        <span className="text-sm">Shared with other passengers</span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-primary-100 rounded-full p-1 mt-0.5 mr-2 border border-primary-300">
                          <div className="bg-primary-500 rounded-full w-2 h-2"></div>
                        </div>
                        <span className="text-sm">Fixed departure times</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-accent-50 p-4 rounded-xl border-2 border-black">
                    <h3 className="font-bubble text-gray-800 mb-2">Private Shuttle</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <div className="bg-accent-100 rounded-full p-1 mt-0.5 mr-2 border border-accent-300">
                          <div className="bg-accent-500 rounded-full w-2 h-2"></div>
                        </div>
                        <span className="text-sm">€{privatePrice} total (up to 8 passengers)</span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-accent-100 rounded-full p-1 mt-0.5 mr-2 border border-accent-300">
                          <div className="bg-accent-500 rounded-full w-2 h-2"></div>
                        </div>
                        <span className="text-sm">Exclusive service just for your group</span>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-accent-100 rounded-full p-1 mt-0.5 mr-2 border border-accent-300">
                          <div className="bg-accent-500 rounded-full w-2 h-2"></div>
                        </div>
                        <span className="text-sm">Flexible departure times</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="cartoon-border bg-white p-6 rotate-1 animate-wobble">
                <h2 className="text-xl font-bubble mb-4 -rotate-1">Pickup Locations in {location}</h2>
                <ul className="space-y-2 -rotate-1">
                  {location === "Trieste" && (
                    <>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Trieste train station (Piazza della Libertà)</span>
                      </li>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Trieste port (Molo Bersaglieri)</span>
                      </li>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Hotels in Trieste city center</span>
                      </li>
                    </>
                  )}
                  
                  {location === "Ljubljana" && (
                    <>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Ljubljana train/bus station</span>
                      </li>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Hotels in Ljubljana city center</span>
                      </li>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Ljubljana Airport (additional €10 fee)</span>
                      </li>
                    </>
                  )}
                  
                  {location === "Koper" && (
                    <>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Koper bus station</span>
                      </li>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Koper cruise port</span>
                      </li>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Hotels in Koper city center</span>
                      </li>
                    </>
                  )}
                  
                  {location === "Divača" && (
                    <>
                      <li className="flex items-start">
                        <AnimatedIcon 
                          icon={<MapPin size={18} className="text-primary-500" />} 
                          animation="bounce" 
                          size="small" 
                          className="mr-2 shrink-0 mt-0.5"
                        />
                        <span>Divača train station</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
            
            <div>
              <div className="cartoon-border bg-white p-6 sticky top-24 rotate-2 animate-wobble">
                <h2 className="text-xl font-bubble mb-4 -rotate-2">Book Your Transfer</h2>
                
                {submitSuccess ? (
                  <div className="text-center py-4 -rotate-2 animate-pop">
                    <div className="mx-auto w-20 h-20 bg-secondary-100 rounded-full border-4 border-black flex items-center justify-center mb-4 animate-bounce-slow">
                      <Check size={36} className="text-secondary-600" />
                    </div>
                    <h3 className="text-lg font-bubble mb-2">Booking Confirmed!</h3>
                    <p className="text-gray-700 mb-6">
                      Thank you for your booking. We've received your request and will contact you shortly to confirm the details.
                    </p>
                    {errorMessage && (
                      <div className="mb-6 p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm border-2 border-yellow-200">
                        {errorMessage}
                      </div>
                    )}
                    <CartoonButton
                      onClick={() => setSubmitSuccess(false)}
                      color="bg-primary-500"
                      className="animate-pop-hover"
                    >
                      Make Another Booking
                    </CartoonButton>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 -rotate-2">
                    <div>
                      <label className="block font-bubble text-gray-700 mb-1">Pickup Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="text" 
                          value={`${location}`}
                          disabled
                          className="w-full pl-10 pr-4 py-2 border-4 border-black bg-gray-50 rounded-xl text-gray-600"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block font-bubble text-gray-700 mb-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="tel" 
                          placeholder="Enter with country code"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="cartoon-input w-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block font-bubble text-gray-700 mb-1">Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="date" 
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="cartoon-input w-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block font-bubble text-gray-700 mb-1">Time</label>
                      <div className="relative">
                        <Clock3 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <select 
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="cartoon-input w-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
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
                          size={18}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block font-bubble text-gray-700 mb-1">
                        Passengers
                        {vehicleType === 'private' && (
                          <span className="text-sm text-gray-500 ml-1">(max 8)</span>
                        )}
                      </label>
                      <div className="flex border-4 border-black rounded-xl overflow-hidden">
                        <button 
                          type="button"
                          onClick={decrementPassengers}
                          className="px-3 py-2 bg-primary-100 hover:bg-primary-200 transition-colors"
                        >
                          <Minus size={16} className="text-primary-700" />
                        </button>
                        <input 
                          type="text" 
                          value={passengers}
                          readOnly
                          className="w-full text-center py-2 focus:outline-none font-bold"
                        />
                        <button 
                          type="button"
                          onClick={incrementPassengers}
                          disabled={vehicleType === 'private' && passengers >= 8}
                          className={`px-3 py-2 transition-colors ${vehicleType === 'private' && passengers >= 8 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-primary-100 hover:bg-primary-200'}`}
                        >
                          <Plus size={16} className={vehicleType === 'private' && passengers >= 8 ? 'text-gray-400' : 'text-primary-700'} />
                        </button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block font-bubble text-gray-700 mb-1">Vehicle Type</label>
                      <div className="space-y-2">
                        <div 
                          className={`border-4 ${vehicleType === 'shared' ? 'border-primary-500 bg-primary-50' : 'border-black'} rounded-xl p-3 flex items-start hover:border-primary-300 hover:bg-primary-50 transition-all cursor-pointer animate-wobble-hover`}
                          onClick={() => setVehicleType('shared')}
                        >
                          <input 
                            type="radio" 
                            name="vehicle" 
                            id="shared" 
                            checked={vehicleType === 'shared'} 
                            onChange={() => setVehicleType('shared')}
                            className="mt-1 mr-3 h-5 w-5" 
                          />
                          <div className="flex-1">
                            <label htmlFor="shared" className="font-bubble block">Shared Shuttle</label>
                            <p className="text-gray-500 text-xs">€{price} per person</p>
                          </div>
                        </div>
                        <div 
                          className={`border-4 ${vehicleType === 'private' ? 'border-primary-500 bg-primary-50' : 'border-black'} rounded-xl p-3 flex items-start hover:border-primary-300 hover:bg-primary-50 transition-all cursor-pointer animate-wobble-hover`}
                          onClick={() => setVehicleType('private')}
                        >
                          <input 
                            type="radio" 
                            name="vehicle" 
                            id="private" 
                            checked={vehicleType === 'private'} 
                            onChange={() => setVehicleType('private')}
                            className="mt-1 mr-3 h-5 w-5" 
                          />
                          <div className="flex-1">
                            <label htmlFor="private" className="font-bubble block">Private Shuttle</label>
                            <p className="text-gray-500 text-xs">€{privatePrice} total (up to 8 people)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t-4 border-black mt-4">
                      <div className="flex justify-between items-center mb-3">
                        <div className="font-bubble">Total Price:</div>
                        <div className="text-xl font-bubble text-primary-600 animate-pulse-slow">€{totalPrice.toFixed(2)}</div>
                      </div>
                      <CartoonButton 
                        type="submit"
                        disabled={isSubmitting}
                        color="bg-primary-500"
                        className="w-full animate-pop-hover"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <span className="animate-spin h-5 w-5 mr-2 border-t-2 border-b-2 border-white rounded-full"></span>
                            Processing...
                          </span>
                        ) : 'Book Now'}
                      </CartoonButton>
                    </div>
                    
                    {submitError && (
                      <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-center border-2 border-red-200 animate-pop">
                        {errorMessage || 'There was an error processing your booking. Please try again or contact us directly.'}
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cave Tickets Section */}
      <section className="py-10 sm:py-16 bg-secondary-50 relative overflow-hidden">
        <AnimatedCloud 
          type="lightning" 
          position="top-left" 
          animation="float" 
          size="large"
          color="text-accent-500"
        />
        
        <div className="container mx-auto px-4 text-center">
          <CartoonBanner text="Don't Forget Your Cave Tickets!" color="bg-accent-500" />
          
          <p className="text-base sm:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Our transfer service does not include entrance tickets to Škocjan Caves. 
            Make sure to purchase your tickets in advance to secure your preferred time slot!
          </p>
          
          <a 
            href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="cartoon-button bg-accent-500 text-black px-6 sm:px-8 py-3 font-bold hover:brightness-105 inline-flex items-center justify-center animate-pop-hover"
          >
            <Ticket className="mr-2 h-5 w-5" />
            Buy Cave Tickets
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-600 text-white border-t-4 border-black py-10 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-accent-300 animate-wobble" />
                  <span className="text-sm sm:text-base">+38670832530</span>
                </li>
                <li className="flex items-center">
                  <Mail className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-accent-300 animate-wobble" />
                  <span className="text-sm sm:text-base">skocjanshuttle@gmail.com</span>
                </li>
                <li className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-accent-300 animate-wobble" />
                  <span className="text-sm sm:text-base">Matavun, Slovenia</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Home</Link></li>
                <li><Link to="/#services" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Services</Link></li>
                <li><Link to="/#about" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> About Us</Link></li>
                <li><Link to="/caves" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Škocjan Caves</Link></li>
                <li><Link to="/#contact" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300" /> Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Popular Routes</h3>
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
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center animate-wobble-hover">
                  <Facebook size={20} />
                </a>
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center animate-wobble-hover">
                  <Instagram size={20} />
                </a>
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center animate-wobble-hover">
                  <Twitter size={20} />
                </a>
              </div>

              <h3 className="text-lg sm:text-xl font-bubble mb-3 sm:mb-4">Buy Cave Tickets</h3>
              <a 
                href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cartoon-button bg-accent-500 text-black px-4 py-2 font-bold hover:brightness-105 flex items-center justify-center w-full animate-pop-hover"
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

export default TransferRoute;