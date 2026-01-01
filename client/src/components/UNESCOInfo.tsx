import React from 'react';
import { Globe, Award, Calendar, MapPin } from 'lucide-react';

export default function UNESCOInfo() {
  return (
    <section id="unesco-info" className="py-16 bg-gradient-to-br from-blue-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* UNESCO Header */}
          <div className="text-center mb-12">
            <div className="unesco-badge mb-4">
              <Award className="w-4 h-4 mr-2" />
              UNESCO World Heritage Site
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Škocjan Caves Regional Park
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover one of the world's most important underground phenomena, 
              inscribed on UNESCO's World Heritage List since 1986.
            </p>
            
            {/* Official Recognition Logos */}
            <div className="mt-8 bg-white/60 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
              <p className="text-sm text-gray-500 mb-4">Official Recognition & Protection</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                <div className="flex flex-col items-center space-y-2">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <svg className="w-12 h-12" viewBox="0 0 100 40" fill="none">
                      {/* UNESCO Logo */}
                      <rect x="5" y="10" width="90" height="4" fill="#000"/>
                      <rect x="10" y="14" width="2" height="16" fill="#000"/>
                      <rect x="20" y="14" width="2" height="16" fill="#000"/>
                      <rect x="30" y="14" width="2" height="16" fill="#000"/>
                      <rect x="40" y="14" width="2" height="16" fill="#000"/>
                      <rect x="50" y="14" width="2" height="16" fill="#000"/>
                      <rect x="60" y="14" width="2" height="16" fill="#000"/>
                      <rect x="70" y="14" width="2" height="16" fill="#000"/>
                      <rect x="80" y="14" width="2" height="16" fill="#000"/>
                      <rect x="88" y="14" width="2" height="16" fill="#000"/>
                      <text x="50" y="37" textAnchor="middle" fontSize="6" fill="#000">UNESCO</text>
                    </svg>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">UNESCO</p>
                  <p className="text-xs text-gray-500">Since 1986</p>
                </div>
                
                <div className="flex flex-col items-center space-y-2">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none">
                      {/* MAB Logo */}
                      <circle cx="20" cy="20" r="18" stroke="#000" strokeWidth="2" fill="none"/>
                      <rect x="8" y="15" width="24" height="2" fill="#000"/>
                      <rect x="8" y="20" width="24" height="2" fill="#000"/>
                      <rect x="8" y="25" width="24" height="2" fill="#000"/>
                      <text x="20" y="35" textAnchor="middle" fontSize="5" fill="#000">MAB</text>
                    </svg>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">MAB</p>
                  <p className="text-xs text-gray-500">Biosphere Reserve</p>
                </div>
                
                <div className="flex flex-col items-center space-y-2">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none">
                      {/* Ramsar Logo */}
                      <path d="M5 30 Q20 15 35 30" stroke="#4F46E5" strokeWidth="2" fill="none"/>
                      <path d="M8 32 Q20 20 32 32" stroke="#4F46E5" strokeWidth="2" fill="none"/>
                      <text x="20" y="37" textAnchor="middle" fontSize="5" fill="#000">RAMSAR</text>
                    </svg>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">Ramsar</p>
                  <p className="text-xs text-gray-500">Wetlands</p>
                </div>
                
                <div className="flex flex-col items-center space-y-2">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <svg className="w-12 h-12" viewBox="0 0 40 40" fill="none">
                      {/* Natura 2000 Logo */}
                      <rect x="10" y="10" width="20" height="15" fill="none" stroke="#228B22" strokeWidth="2"/>
                      <circle cx="13" cy="13" r="1" fill="#228B22"/>
                      <circle cx="17" cy="13" r="1" fill="#228B22"/>
                      <circle cx="21" cy="13" r="1" fill="#228B22"/>
                      <circle cx="25" cy="13" r="1" fill="#228B22"/>
                      <circle cx="27" cy="13" r="1" fill="#228B22"/>
                      <text x="20" y="35" textAnchor="middle" fontSize="5" fill="#000">NATURA 2000</text>
                    </svg>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">Natura 2000</p>
                  <p className="text-xs text-gray-500">EU Protected</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Facts Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="glass-card rounded-2xl p-6 text-center">
              <Globe className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">World Heritage</h3>
              <p className="text-sm text-gray-600">
                Recognized for exceptional universal value to humanity
              </p>
            </div>
            
            <div className="glass-card rounded-2xl p-6 text-center">
              <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Since 1986</h3>
              <p className="text-sm text-gray-600">
                One of the first natural sites in Slovenia protected by UNESCO
              </p>
            </div>
            
            <div className="glass-card rounded-2xl p-6 text-center">
              <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Karst Phenomena</h3>
              <p className="text-sm text-gray-600">
                Underground river canyon and massive cave chambers
              </p>
            </div>
          </div>

          {/* Main Description */}
          <div className="glass-card rounded-3xl p-8">
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="text-lg leading-relaxed mb-6">
                The Škocjan Caves represent one of the most spectacular underground landscapes on Earth. This extraordinary cave system in Slovenia's Karst region was carved by the Reka River over millions of years, creating the world's largest known underground canyon. The river disappears into the depths at Škocjan and flows underground for 34 kilometers before emerging near Monfalcone, Italy, eventually reaching the Adriatic Sea.
              </p>
              
              <p className="text-lg leading-relaxed mb-6">
                What makes Škocjan Caves truly exceptional is the massive Murmuring Cave (Šumeča jama), which contains underground chambers reaching heights of over 140 meters - equivalent to a 45-story building. The thunderous sound of the Reka River echoing through these colossal chambers creates an awe-inspiring natural symphony that visitors never forget.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Geological Marvel</h4>
                  <p className="text-gray-600 mb-4">
                    The Škocjan Caves feature the world's largest known underground canyon, with the Murmuring Cave reaching heights of over 140 meters and lengths of 2.2 kilometers. The natural bridge spanning the canyon is 45 meters long and represents one of the most dramatic underground landscapes on Earth. The cave system includes the Silent Cave, Great Hall, and numerous smaller chambers connected by underground passages.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Scientific Importance</h4>
                  <p className="text-gray-600 mb-4">
                    As a classic karst phenomenon, Škocjan Caves has given its name to an entire region (the Karst Plateau) and influenced scientific understanding of limestone cave formation worldwide. The site hosts rare endemic species including the cave beetle Anophthalmus hitleri and various cave-adapted crustaceans, making it a living laboratory for speleological research.
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 mt-8">
                <h4 className="font-semibold text-blue-900 mb-4">Experience the Wonder of Škocjan Caves</h4>
                <ul className="space-y-3 text-blue-800">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Underground Cathedral:</strong> Stand in chambers so vast they could house St. Peter's Basilica, with ceilings disappearing into darkness above
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Natural Symphony:</strong> Listen to the thunderous Reka River as it crashes through the underground canyon 140 meters below
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Scientific Marvel:</strong> Walk through the birthplace of karst science, where geological terms like "karst" originated
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>UNESCO Heritage:</strong> Witness why this site was among the first natural monuments protected as a World Heritage Site
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Living Ecosystem:</strong> Discover rare cave-adapted species found nowhere else on Earth, including endemic beetles and crustaceans
                  </li>
                </ul>
                
                <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-4 mt-6">
                  <p className="text-blue-900 font-medium text-center mb-3">
                    "A journey through Škocjan Caves is a journey through time itself - from the prehistoric formations to the cutting-edge conservation efforts protecting this underground treasure for future generations."
                  </p>
                  <div className="text-center">
                    <p className="text-xs text-blue-700 font-medium">Multiple International Protections</p>
                    <p className="text-xs text-blue-600">UNESCO World Heritage • MAB Biosphere Reserve • Ramsar Wetlands • Natura 2000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cave Tour Information */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Explore the Cave System
              </h3>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Three distinct tour routes offer different perspectives of this underground marvel, from accessible walks to challenging underground adventures.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* Tour Route 1 */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">1</div>
                  <h4 className="font-semibold text-gray-900">Classic Tour</h4>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Distance:</span>
                    <span>300m underground</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Duration:</span>
                    <span>15 minutes</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Difficulty:</span>
                    <span>Easy (100 steps)</span>
                  </div>
                  <p className="text-gray-600 mt-3">
                    Perfect introduction to the Murmuring Cave with spectacular views of the underground canyon and natural bridge.
                  </p>
                </div>
              </div>

              {/* Tour Route 2 */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">2</div>
                  <h4 className="font-semibold text-gray-900">Extended Tour</h4>
                  <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full ml-2">Seasonal</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Distance:</span>
                    <span>600m underground</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Duration:</span>
                    <span>30 minutes</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Difficulty:</span>
                    <span>Moderate (400 steps)</span>
                  </div>
                  <p className="text-gray-600 mt-3">
                    Deeper exploration including the Natural Bridge area with closer views of the underground river system.
                  </p>
                </div>
              </div>

              {/* Tour Route 3 */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">3</div>
                  <h4 className="font-semibold text-gray-900">Adventure Tour</h4>
                  <span className="text-xs bg-pink-100 text-pink-800 px-2 py-1 rounded-full ml-2">Seasonal</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Distance:</span>
                    <span>2.5km total journey</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Duration:</span>
                    <span>1.5 hours</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Difficulty:</span>
                    <span>Challenging (700 steps)</span>
                  </div>
                  <p className="text-gray-600 mt-3">
                    Complete cave system experience including Mahořičeva Cave and multiple underground chambers.
                  </p>
                </div>
              </div>
            </div>

            {/* Cave System Features */}
            <div className="glass-card rounded-3xl p-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-6 text-center">Underground Wonders You'll Discover</h4>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                    </svg>
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Murmuring Cave</h5>
                  <p className="text-sm text-gray-600">140-meter-high chamber with thunderous river sounds</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Silent Cave</h5>
                  <p className="text-sm text-gray-600">Peaceful chambers with spectacular limestone formations</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                    </svg>
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Natural Bridge</h5>
                  <p className="text-sm text-gray-600">45-meter limestone bridge spanning the underground canyon</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Reka River</h5>
                  <p className="text-sm text-gray-600">Underground river flowing 34km to the Adriatic Sea</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6 mt-8">
                <div className="text-center">
                  <h5 className="font-semibold text-gray-900 mb-3">Planning Your Visit</h5>
                  <p className="text-gray-600 mb-4">
                    Tours run year-round with seasonal variations. The Classic Tour (Route 1) operates daily, while Extended and Adventure tours are available during peak seasons.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 text-sm">
                    <span className="bg-white px-3 py-1 rounded-full text-gray-700 border">🌡️ Cave temperature: 11°C year-round</span>
                    <span className="bg-white px-3 py-1 rounded-full text-gray-700 border">👟 Comfortable walking shoes recommended</span>
                    <span className="bg-white px-3 py-1 rounded-full text-gray-700 border">🧥 Light jacket advised</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}