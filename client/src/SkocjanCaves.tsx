import React, { useState } from 'react';
import { MapPin, Ticket, Menu, X, ArrowLeft, Star, Heart, CloudSun, CloudRain, CloudLightning } from 'lucide-react';
import { Link } from 'react-router-dom';
import CartoonButton from './components/CartoonButton';
import CartoonBanner from './components/CartoonBanner';
import CartoonCard from './components/CartoonCard';
import AnimatedCloud from './components/AnimatedCloud';
import AnimatedIcon from './components/AnimatedIcon';

function SkocjanCaves() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = (e: React.MouseEvent) => {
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
              Buy Tickets
            </a>
            <Link to="/" className="cartoon-button bg-primary-500 text-white px-6 py-2 font-bold hover:brightness-105 transition animate-pop-hover">
              Book Shuttle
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
                  Book Shuttle
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section for Caves Article */}
      <section 
        className="relative py-16 md:py-24 lg:py-32 overflow-hidden" 
        style={{ 
          backgroundImage: "url('/93eb693e413b89e7681c93075c340165.jpg')",
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-30"></div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-accent-50 transform -skew-y-3"></div>
        
        {/* Animated clouds */}
        <AnimatedCloud 
          type="sun" 
          position="top-right" 
          animation="float" 
          size="medium"
        />
        
        <AnimatedCloud 
          type="rain" 
          position="bottom-left" 
          animation="bounce" 
          size="small"
          color="text-primary-500"
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl cartoon-border bg-white bg-opacity-95 p-8 -rotate-1 shadow-cartoon-xl border-4 border-black animate-float">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bubble text-primary-600 mb-4 sm:mb-6 rotate-1">
              Škocjan Caves Adventure!
            </h1>
            <p className="text-lg sm:text-xl mb-6 sm:mb-8 rotate-1">
              Discover Slovenia's Amazing Underground Wonder and UNESCO World Heritage Site!
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 rotate-1">
              <a 
                href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cartoon-button bg-accent-500 text-black py-3 px-6 font-bold hover:brightness-105 inline-flex items-center justify-center text-lg sm:text-xl animate-pop-hover"
              >
                <Ticket className="mr-2 h-5 w-5" />
                Buy Cave Tickets
              </a>
              <Link 
                to="/" 
                className="cartoon-button bg-primary-500 text-white py-3 px-6 font-bold hover:brightness-105 inline-flex items-center justify-center text-lg sm:text-xl animate-pop-hover"
              >
                Book Transportation
              </Link>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary-300 rounded-full border-2 border-black animate-pulse-slow"></div>
            <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-accent-300 rounded-full border-2 border-black animate-pulse-slow"></div>
          </div>
        </div>
      </section>

      {/* Main Article Content */}
      <article className="container mx-auto px-4 py-12 sm:py-16 max-w-4xl relative">
        <AnimatedCloud 
          type="lightning" 
          position="bottom-right" 
          animation="float" 
          size="small"
          color="text-accent-500"
        />
        
        <div className="prose prose-lg max-w-none">
          <div className="mb-8 sm:mb-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center text-primary-500 cartoon-button bg-white px-3 py-1 animate-wobble-hover">
              <MapPin size={20} className="mr-2" />
              <span className="text-sm">Škocjan, Slovenia</span>
            </div>
            <div className="bg-accent-500 text-black text-sm px-3 py-1 rounded-bubble self-start sm:self-auto border-2 border-black font-bubble animate-pulse-slow">
              UNESCO World Heritage Site
            </div>
          </div>
          
          <div className="cartoon-border bg-white p-6 mb-8 rotate-1 animate-float">
            <p className="lead text-lg sm:text-xl text-gray-700 mb-6 sm:mb-8 -rotate-1">
              Hidden beneath the limestone plateau of southwestern Slovenia lies one of Europe's most remarkable natural wonders—the Škocjan Caves! This extraordinary underground system, designated a UNESCO World Heritage site in 1986, represents one of the most significant karst phenomena worldwide and offers visitors a glimpse into Earth's geological marvels.
            </p>
          </div>

          <CartoonCard title="Geological Marvel" icon={<AnimatedIcon icon={<Star className="text-primary-500\" size={24} />} animation="pulse" />}>
            <p className="text-base sm:text-lg text-gray-700">
              The Škocjan Caves system formed over millions of years as the Reka River carved its path through the soluble limestone landscape. This process created a spectacular network of chambers, passages, and collapsed dolines spanning approximately 6 kilometers in length, with some chambers reaching heights of over 100 meters!
            </p>
            
            <p className="text-base sm:text-lg text-gray-700 mt-4">
              Perhaps the most dramatic element is the underground canyon where the Reka River flows. After disappearing under the surface near the village of Škocjan, the river carves a magnificent gorge through the cave system, plunging over cascades and eventually emerging about 34 kilometers away at Timavo Springs near the Adriatic Sea.
            </p>
          </CartoonCard>

          <CartoonCard title="Historical Significance" icon={<AnimatedIcon icon={<Star className="text-primary-500\" size={24} />} animation="wobble" />} color="bg-accent-50">
            <p className="text-base sm:text-lg text-gray-700">
              Archaeological evidence reveals that humans have been aware of the caves since prehistoric times. The earliest traces of human presence date back to the Mesolithic period (approximately 10,000 BCE), with more substantial evidence from the Neolithic, Bronze, and Iron Ages.
            </p>
            
            <p className="text-base sm:text-lg text-gray-700 mt-4">
              In the late 19th century, cave explorers began systematically mapping the system. Pioneering speleologists like Anton Hanke and Adolf Schmidl documented parts of the caves in the 1850s, but it wasn't until 1890 when French speleologist E.A. Martel conducted a thorough exploration that the true magnitude of the system was understood.
            </p>
          </CartoonCard>

          <CartoonCard title="Unique Ecosystem" icon={<AnimatedIcon icon={<Star className="text-primary-500\" size={24} />} animation="bounce" />}>
            <p className="text-base sm:text-lg text-gray-700">
              The Škocjan Caves host a remarkable biodiversity adapted to the subterranean environment. This includes over 200 aquatic and terrestrial cave species, many of which are endemic to this system. The olm (Proteus anguinus)—a pale, blind salamander known locally as "human fish" due to its pinkish skin color—is perhaps the most famous inhabitant.
            </p>
            
            <p className="text-base sm:text-lg text-gray-700 mt-4">
              The collapse dolines above the caves create unique microclimates where Mediterranean, Sub-Mediterranean, Sub-Pannonian, Central European, and Illyrian plant species coexist in unusual proximity, making the area a botanical junction of exceptional importance.
            </p>
          </CartoonCard>

          <CartoonCard title="Tourism and Conservation" icon={<AnimatedIcon icon={<Star className="text-primary-500\" size={24} />} animation="float" />} color="bg-accent-50">
            <p className="text-base sm:text-lg text-gray-700">
              Today, approximately 100,000 visitors explore the caves annually via guided tours that follow secured pathways including bridges suspended high above the underground river. The cave management strictly regulates visitor numbers and behavior to minimize human impact on this delicate ecosystem.
            </p>
            
            <p className="text-base sm:text-lg text-gray-700 mt-4">
              Beyond its UNESCO World Heritage status, the caves are protected as a Regional Park and recognized under the Ramsar Convention as a wetland of international importance. The Škocjan Caves Park Public Service Agency oversees conservation efforts, scientific research, and educational programs aimed at preserving this natural treasure for future generations.
            </p>
            
            <p className="text-base sm:text-lg text-gray-700 mt-4">
              Visitors experience not only the magnificent chambers and roaring underground river but also gain insight into the interconnectedness of surface and subsurface ecosystems. The disappearing Reka River dramatically demonstrates how surface pollution can directly impact groundwater quality, making the caves an important symbol for karst water protection worldwide.
            </p>
          </CartoonCard>

          <div className="cartoon-border bg-secondary-50 p-6 sm:p-8 mt-8 sm:mt-12 rotate-2 animate-wobble">
            <h3 className="text-lg sm:text-xl font-bubble text-gray-800 mb-3 sm:mb-4 -rotate-2">Planning Your Visit</h3>
            <p className="mb-4 text-base sm:text-lg text-gray-700 -rotate-2">
              The caves are open to visitors year-round, though opening hours vary seasonally. The interior temperature remains a constant 12°C (54°F), regardless of outside weather conditions, so appropriate clothing is recommended. The standard tour takes approximately 2 hours and involves walking about 3 kilometers with significant elevation changes, including 500 steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-6 sm:mt-8 -rotate-2">
              <a 
                href="https://park-skocjanske-jame.mojekarte.si/en/buy-step-1.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cartoon-button bg-accent-500 text-black px-6 py-3 font-bold hover:brightness-105 inline-flex items-center justify-center animate-pop-hover"
              >
                <Ticket className="mr-2 h-5 w-5" />
                Purchase Cave Tickets
              </a>
              <Link 
                to="/" 
                className="cartoon-button bg-primary-500 text-white px-6 py-3 font-bold hover:brightness-105 inline-flex items-center justify-center animate-pop-hover"
              >
                Book Shuttle Service
              </Link>
            </div>
          </div>
        </div>
      </article>
      
      {/* Footer */}
      <footer className="bg-primary-600 text-white border-t-4 border-black py-10 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Contact Us</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li className="flex items-center">
                  <span className="mr-2 text-accent-300 animate-wobble">📞</span>
                  <span className="text-sm sm:text-base">+38670832530</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-accent-300 animate-wobble">✉️</span>
                  <span className="text-sm sm:text-base">skocjanshuttle@gmail.com</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-accent-300 animate-wobble">📍</span>
                  <span className="text-sm sm:text-base">Matavun, Slovenia</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> Home</Link></li>
                <li><Link to="/#services" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> Services</Link></li>
                <li><Link to="/#about" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> About Us</Link></li>
                <li><Link to="/caves" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> Škocjan Caves</Link></li>
                <li><Link to="/#contact" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Star size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Popular Destinations</h3>
              <ul className="space-y-2">
                <li><Link to="/transfers/ljubljana-to-skocjan" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Heart size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> Ljubljana to Škocjanske Caves</Link></li>
                <li><Link to="/transfers/trieste-to-skocjan" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Heart size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> Trieste to Škocjanske Caves</Link></li>
                <li><Link to="/transfers/divaca-to-skocjan" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Heart size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> Divača to Škocjanske Caves</Link></li>
                <li><Link to="/transfers/koper-to-skocjan" className="hover:text-accent-300 transition-colors text-sm sm:text-base flex items-center"><Heart size={12} className="mr-1 text-accent-300 animate-pulse-slow" /> Koper to Škocjanske Caves</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bubble mb-4">Follow Us</h3>
              <div className="flex space-x-4 mb-6 sm:mb-8">
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center animate-wobble-hover">
                  <span className="text-xl">𝔽</span>
                </a>
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center animate-wobble-hover">
                  <span className="text-xl">𝕀</span>
                </a>
                <a href="#" className="bg-primary-700 hover:bg-primary-800 transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white flex items-center justify-center animate-wobble-hover">
                  <span className="text-xl">𝕏</span>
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

          <div className="border-t-4 border-primary-700 mt-6 sm:mt-12 pt-6 sm:pt-8 text-center text-accent-100">
            <p className="text-sm sm:text-base">© 2025 Škocjan Shuttle. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default SkocjanCaves;