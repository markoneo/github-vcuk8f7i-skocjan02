import React, { useState } from 'react';
import Navigation from '../components/modern/Navigation';
import { MapPin, Clock, TrendingUp, Info, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function CaveMap() {
  const [selectedRoute, setSelectedRoute] = useState<number | null>(null);

  const routes = [
    {
      id: 1,
      name: "Classic Tour",
      color: "green",
      distance: "300m",
      duration: "15 min",
      difficulty: "Easy",
      steps: 100,
      description: "Perfect introduction to the Murmuring Cave with spectacular views of the underground canyon and natural bridge.",
      features: ["Murmuring Cave", "Natural Bridge viewpoint", "Underground canyon"]
    },
    {
      id: 2,
      name: "Extended Tour",
      color: "orange",
      distance: "600m",
      duration: "30 min",
      difficulty: "Moderate",
      steps: 400,
      seasonal: true,
      description: "Deeper exploration including the Natural Bridge area with closer views of the underground river system.",
      features: ["Natural Bridge crossing", "Closer river views", "Extended chambers"]
    },
    {
      id: 3,
      name: "Adventure Tour",
      color: "pink",
      distance: "2.5km",
      duration: "1.5 h",
      difficulty: "Challenging",
      steps: 700,
      seasonal: true,
      description: "Complete cave system experience including Mahořičeva Cave and multiple underground chambers.",
      features: ["Mahořičeva Cave", "Complete system tour", "Multiple chambers", "Advanced pathways"]
    }
  ];

  const getRouteColor = (color: string) => {
    switch (color) {
      case 'green': return 'text-green-600 bg-green-500';
      case 'orange': return 'text-orange-600 bg-orange-500';
      case 'pink': return 'text-pink-600 bg-pink-600';
      default: return 'text-gray-600 bg-gray-500';
    }
  };

  const getRouteColorLight = (color: string) => {
    switch (color) {
      case 'green': return 'bg-green-50 border-green-200';
      case 'orange': return 'bg-orange-50 border-orange-200';
      case 'pink': return 'bg-pink-50 border-pink-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Header */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-blue-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Škocjan Caves Map & Routes
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore the detailed map of the world's largest underground canyon system and plan your underground adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            {/* Cave Map */}
            <div className="glass-card rounded-3xl p-8 mb-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Interactive Cave System Map
                </h2>
                <p className="text-gray-600">
                  Click on route numbers to explore different tour options through the underground wonder.
                </p>
              </div>

              {/* Map Container */}
              <div className="relative bg-white rounded-2xl p-4 overflow-hidden shadow-lg">
                {/* Authentic Cave System Map */}
                <div className="relative w-full">
                  <img 
                    src="/cave-map.png"
                    alt="Škocjan Caves Official Map"
                    className="w-full h-auto rounded-lg"
                  />
                  
                  {/* Interactive Overlay for Route Selection */}
                  <div className="absolute inset-0">
                    <svg className="w-full h-full" viewBox="0 0 911 500" fill="none">
                      {/* Invisible clickable areas for route selection */}
                      
                      {/* Route 1 Exit - Green */}
                      <circle 
                        cx="420" 
                        cy="210" 
                        r="25" 
                        fill="transparent" 
                        className="cursor-pointer hover:fill-green-500 hover:fill-opacity-20" 
                        onClick={() => setSelectedRoute(selectedRoute === 1 ? null : 1)}
                      />
                      
                      {/* Route 2 Exit - Orange */}
                      <circle 
                        cx="460" 
                        cy="290" 
                        r="25" 
                        fill="transparent" 
                        className="cursor-pointer hover:fill-orange-500 hover:fill-opacity-20" 
                        onClick={() => setSelectedRoute(selectedRoute === 2 ? null : 2)}
                      />
                      
                      {/* Route 3 Exit - Pink */}
                      <circle 
                        cx="615" 
                        cy="430" 
                        r="25" 
                        fill="transparent" 
                        className="cursor-pointer hover:fill-pink-500 hover:fill-opacity-20" 
                        onClick={() => setSelectedRoute(selectedRoute === 3 ? null : 3)}
                      />

                      {/* Highlight selected route */}
                      {selectedRoute === 1 && (
                        <circle cx="420" cy="210" r="30" fill="none" stroke="#10B981" strokeWidth="4" strokeDasharray="8,4" className="animate-pulse"/>
                      )}
                      {selectedRoute === 2 && (
                        <circle cx="460" cy="290" r="30" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8,4" className="animate-pulse"/>
                      )}
                      {selectedRoute === 3 && (
                        <circle cx="615" cy="430" r="30" fill="none" stroke="#EC4899" strokeWidth="4" strokeDasharray="8,4" className="animate-pulse"/>
                      )}
                    </svg>
                  </div>
                </div>

                {/* Interactive Legend */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {routes.map((route) => (
                    <button
                      key={route.id}
                      onClick={() => setSelectedRoute(selectedRoute === route.id ? null : route.id)}
                      className={`p-4 rounded-xl border-2 transition-all hover:shadow-md ${
                        selectedRoute === route.id 
                          ? getRouteColorLight(route.color) + ' ring-2 ring-offset-2 ring-blue-500' 
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        <div className={`w-6 h-6 ${getRouteColor(route.color).split(' ')[1]} rounded-full flex items-center justify-center text-white font-bold text-sm mr-3`}>
                          {route.id}
                        </div>
                        <h4 className="font-semibold text-gray-900">{route.name}</h4>
                        {route.seasonal && (
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full ml-2">Seasonal</span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600 text-left">
                        <p>{route.distance} • {route.duration} • {route.difficulty}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Legend matching the reference image */}
            <div className="glass-card rounded-2xl p-6 mb-8 bg-white/90">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
                {/* Guided Tour Info */}
                <div className="text-center md:col-span-1">
                  <div className="flex items-center justify-center mb-2">
                    <svg className="w-8 h-8 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3"/>
                      <path d="M12 1v6m0 6v6"/>
                    </svg>
                    <span className="font-semibold text-gray-900">Voden ogled / Guided tour</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-sm">
                    <span className="font-bold">2,5 km</span>
                    <span>•</span>
                    <span className="font-bold">1,5 h</span>
                    <span>•</span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 14l3-3 3 3 7-7"/>
                      </svg>
                      700
                    </span>
                  </div>
                </div>

                {/* Route 1 */}
                <div className="text-center">
                  <div className={`w-8 h-8 ${getRouteColor('green').split(' ')[1]} rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 mx-auto`}>
                    1
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">IZHOD / EXIT</div>
                  <div className="text-xs text-gray-600 mb-2">Odprto v sezoni / Open in season</div>
                  <div className="flex items-center justify-center space-x-2 text-sm">
                    <span className="font-bold text-green-600">300 m</span>
                    <span>•</span>
                    <span className="font-bold text-green-600">15 min</span>
                    <span>•</span>
                    <span className="flex items-center text-green-600">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 14l3-3 3 3 7-7"/>
                      </svg>
                      100
                    </span>
                  </div>
                </div>

                {/* Route 2 */}
                <div className="text-center">
                  <div className={`w-8 h-8 ${getRouteColor('orange').split(' ')[1]} rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 mx-auto`}>
                    2
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">IZHOD / EXIT</div>
                  <div className="text-xs text-gray-600 mb-2">Odprto v sezoni / Open in season</div>
                  <div className="flex items-center justify-center space-x-2 text-sm">
                    <span className="font-bold text-orange-600">600 m</span>
                    <span>•</span>
                    <span className="font-bold text-orange-600">30 min</span>
                    <span>•</span>
                    <span className="flex items-center text-orange-600">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 14l3-3 3 3 7-7"/>
                      </svg>
                      400
                    </span>
                  </div>
                </div>

                {/* Route 3 */}
                <div className="text-center">
                  <div className={`w-8 h-8 ${getRouteColor('pink').split(' ')[1]} rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 mx-auto`}>
                    3
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">IZHOD / EXIT</div>
                  <div className="text-xs text-gray-600 mb-2">Odprto v sezoni / Open in season</div>
                  <div className="flex items-center justify-center space-x-2 text-sm">
                    <span className="font-bold text-pink-600">2,5 km</span>
                    <span>•</span>
                    <span className="font-bold text-pink-600">1,5 h</span>
                    <span>•</span>
                    <span className="flex items-center text-pink-600">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 14l3-3 3 3 7-7"/>
                      </svg>
                      700
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Route Details */}
            {selectedRoute && (
              <div className="glass-card rounded-3xl p-8">
                <div className="max-w-4xl mx-auto">
                  {(() => {
                    const route = routes.find(r => r.id === selectedRoute)!;
                    return (
                      <div>
                        <div className="flex items-center mb-6">
                          <div className={`w-12 h-12 ${getRouteColor(route.color).split(' ')[1]} rounded-xl flex items-center justify-center text-white font-bold text-xl mr-4`}>
                            {route.id}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900">{route.name}</h3>
                            {route.seasonal && (
                              <span className="inline-block text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full mt-2">Open in season</span>
                            )}
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-4">Tour Details</h4>
                            <div className="space-y-3">
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 text-gray-400 mr-3" />
                                <span className="text-gray-600">Distance: <strong>{route.distance}</strong></span>
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 text-gray-400 mr-3" />
                                <span className="text-gray-600">Duration: <strong>{route.duration}</strong></span>
                              </div>
                              <div className="flex items-center">
                                <TrendingUp className="w-4 h-4 text-gray-400 mr-3" />
                                <span className="text-gray-600">Difficulty: <strong>{route.difficulty}</strong> ({route.steps} steps)</span>
                              </div>
                            </div>
                            
                            <p className="text-gray-600 mt-4 leading-relaxed">
                              {route.description}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-900 mb-4">Key Features</h4>
                            <ul className="space-y-2">
                              {route.features.map((feature, index) => (
                                <li key={index} className="flex items-center">
                                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                                  <span className="text-gray-600">{feature}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-6 bg-blue-50 rounded-lg p-4">
                              <div className="flex items-start">
                                <Info className="w-4 h-4 text-blue-600 mr-2 mt-0.5" />
                                <div className="text-sm text-blue-800">
                                  <p className="font-medium mb-1">Preparation Tips</p>
                                  <p>Wear comfortable walking shoes and bring a light jacket. Cave temperature is 11°C year-round.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* Cave Tickets Purchase */}
            <div className="glass-card rounded-3xl p-8 mb-8 bg-gradient-to-r from-blue-50 to-orange-50 border-2 border-blue-200">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Purchase Cave Tickets</h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Book your entrance tickets to Škocjan Caves directly through the official park ticketing system. 
                  Advance booking is recommended, especially during peak season.
                </p>
                <a 
                  href="https://park-skocjanske-jame.mojekarte.si/si/celotna-ponudba.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 gradient-bg text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"/>
                  </svg>
                  Buy Cave Tickets Online
                  <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                </a>
                <p className="text-sm text-gray-500 mt-3">
                  Official Škocjan Caves Park Ticketing System
                </p>
              </div>
            </div>

            {/* General Information */}
            <div className="glass-card rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Essential Visit Information</h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Operating Hours</h4>
                  <p className="text-sm text-gray-600">Daily tours available<br/>Seasonal variations apply</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                  <p className="text-sm text-gray-600">Škocjan Caves Regional Park<br/>Slovenia, Karst Region</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Book in Advance</h4>
                  <p className="text-sm text-gray-600">Tickets recommended<br/>Limited group sizes</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}