import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchItinerary } from '../api/api';

const Itinerary = () => {
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getItinerary = async () => {
      try {
        const data = await fetchItinerary('user123');
        setItinerary(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching itinerary:', error);
        setLoading(false);
      }
    };
    getItinerary();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white pt-24">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-black mb-4 mx-auto"></div>
          <p className="text-gray-600">Loading your itinerary...</p>
        </div>
      </div>
    );
  }

  const places = itinerary?.places || [];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-black to-gray-900 text-white py-24 pt-32">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">My Trip Planner</h1>
          <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto">
            {places.length > 0
              ? `You have ${places.length} amazing ${places.length === 1 ? 'destination' : 'destinations'} in your itinerary`
              : 'Start planning your dream trip by adding destinations'}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        {places.length === 0 ? (
          /* Empty State */
          <div className="max-w-3xl mx-auto text-center py-20">
            <div className="bg-gray-50 rounded-3xl p-16">
              <div className="text-8xl mb-8">✈️</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Your Adventure Awaits</h2>
              <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                Start building your perfect itinerary by exploring our curated collection of world-class destinations
              </p>
              <Link
                to="/explore"
                className="inline-block bg-black text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-xl"
              >
                Explore Destinations
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-black text-white rounded-3xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">{places.length}</div>
                <div className="text-gray-400 text-lg">Destinations</div>
              </div>
              <div className="bg-black text-white rounded-3xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">{new Set(places.map(p => p.country)).size}</div>
                <div className="text-gray-400 text-lg">Countries</div>
              </div>
              <div className="bg-black text-white rounded-3xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">{new Set(places.map(p => p.category)).size}</div>
                <div className="text-gray-400 text-lg">Categories</div>
              </div>
            </div>

            {/* Itinerary Header */}
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">Your Destinations</h2>
                <p className="text-gray-600">Plan your perfect journey</p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-3 bg-gray-100 text-black rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center gap-2"
                >
                  🖨️ Print
                </button>
                <Link
                  to="/explore"
                  className="px-6 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  + Add More
                </Link>
              </div>
            </div>

            {/* Destinations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {places.map((place, index) => (
                <Link
                  key={place._id}
                  to={`/place/${place._id}`}
                  className="group relative h-[400px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]"
                >
                  {/* Background Image */}
                  <img
                    src={place.image}
                    alt={place.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                  {/* Day Number Badge */}
                  <div className="absolute top-6 left-6 z-10">
                    <div className="bg-white text-black w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                      {index + 1}
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-6 right-6 z-10">
                    <span className="bg-white/10 backdrop-blur-xl text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border border-white/20">
                      {place.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-3 text-white/80 text-sm">
                      <span>📍</span>
                      <span>{place.country}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                      {place.name}
                    </h3>
                    <p className="text-gray-300 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {place.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Trip Summary */}
            <div className="bg-gray-50 rounded-3xl p-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Trip Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Countries Visiting</h4>
                  <div className="flex flex-wrap gap-2">
                    {[...new Set(places.map(p => p.country))].map((country) => (
                      <span
                        key={country}
                        className="bg-white px-4 py-2 rounded-full text-sm font-medium text-gray-900 shadow-sm"
                      >
                        {country}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {[...new Set(places.map(p => p.category))].map((category) => (
                      <span
                        key={category}
                        className="bg-white px-4 py-2 rounded-full text-sm font-medium text-gray-900 shadow-sm"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="text-lg font-bold text-gray-900 mb-4">💡 Travel Tips</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Save this itinerary and access it anytime</li>
                  <li>✓ Check visa requirements for each country</li>
                  <li>✓ Book accommodations in advance for popular destinations</li>
                  <li>✓ Consider travel insurance for international trips</li>
                </ul>
              </div>
            </div>

            {/* CTA Section */}
            <div className="mt-16 text-center bg-black text-white rounded-3xl p-16">
              <h3 className="text-4xl font-bold mb-4">Ready to Explore More?</h3>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto font-light">
                Discover more amazing destinations to add to your itinerary
              </p>
              <Link
                to="/explore"
                className="inline-block bg-white text-black px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-2xl"
              >
                Explore More Destinations
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Itinerary;