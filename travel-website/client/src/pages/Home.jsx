import React, { useState, useEffect } from 'react';
import { fetchPlaces } from '../api/api';
import PlaceCard from '../components/PlaceCard';
import FilterButtons from '../components/FilterButtons';
import CountrySelector from '../components/CountrySelector';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const [places, setPlaces] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  useEffect(() => {
    const getPlaces = async () => {
      try {
        const data = await fetchPlaces();
        setPlaces(data);
        const uniqueCountries = [...new Set(data.map(place => place.country))].sort();
        setCountries(uniqueCountries);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching places:', error);
        setLoading(false);
      }
    };
    getPlaces();
  }, []);

  const filteredPlaces = places.filter(
    (place) =>
      (selectedCountry === '' || place.country === selectedCountry) &&
      (selectedCategory === '' || place.category === selectedCategory)
  );

  const categories = ['Historical', 'Religious', 'Modern', 'Nature', 'Archaeological'];
  const uniqueCategories = [...new Set(places.map(place => place.category))].filter(cat => cat);
  const featuredPlaces = places.slice(0, 6);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section - Canoply Style */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"
            alt="Travel Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-8 leading-none tracking-tight">
            Explore the<br />World
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Discover breathtaking destinations and create unforgettable memories around the globe
          </p>
          <Link
            to="/explore"
            className="inline-block bg-white text-black px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-2xl"
          >
            Start Exploring
          </Link>
        </div>
      </div>

      {/* Search Section */}
      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Where to next?</h2>
            <p className="text-xl text-gray-600 font-light">Search from {places.length} amazing destinations</p>
          </div>
          <div className="max-w-3xl mx-auto bg-white rounded-full p-3 flex items-center shadow-xl border border-gray-100">
            <div className="pl-6 text-2xl text-gray-400">🔍</div>
            <input
              type="text"
              placeholder="Search destinations..."
              className="flex-1 bg-transparent border-none px-6 py-4 text-gray-900 placeholder-gray-400 focus:outline-none text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              onClick={handleSearch}
              className="bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Featured Destinations - Asymmetric Grid */}
      {!loading && featuredPlaces.length > 0 && (
        <div className="py-32 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex justify-between items-end mb-16">
              <div>
                <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Featured Destinations</h2>
                <div className="w-24 h-1 bg-black"></div>
              </div>
              <Link
                to="/explore"
                className="text-lg font-bold text-black hover:text-gray-600 transition-colors flex items-center gap-2"
              >
                View All <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>

            {/* Asymmetric Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Large Card - Spans 8 columns */}
              {featuredPlaces[0] && (
                <div className="md:col-span-8">
                  <PlaceCard place={featuredPlaces[0]} large />
                </div>
              )}

              {/* Small Card - Spans 4 columns */}
              {featuredPlaces[1] && (
                <div className="md:col-span-4">
                  <PlaceCard place={featuredPlaces[1]} />
                </div>
              )}

              {/* Medium Cards - 2x4 columns */}
              {featuredPlaces[2] && (
                <div className="md:col-span-4">
                  <PlaceCard place={featuredPlaces[2]} />
                </div>
              )}
              {featuredPlaces[3] && (
                <div className="md:col-span-4">
                  <PlaceCard place={featuredPlaces[3]} />
                </div>
              )}
              {featuredPlaces[4] && (
                <div className="md:col-span-4">
                  <PlaceCard place={featuredPlaces[4]} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <div className="py-24 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-6xl font-bold mb-2">30+</div>
              <div className="text-gray-400 text-lg">Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold mb-2">24+</div>
              <div className="text-gray-400 text-lg">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold mb-2">5</div>
              <div className="text-gray-400 text-lg">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold mb-2">24/7</div>
              <div className="text-gray-400 text-lg">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* All Destinations with Filters */}
      <div className="py-32 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">All Destinations</h2>
            <div className="w-24 h-1 bg-black mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sidebar Filters */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 sticky top-24">
                <div className="space-y-8">
                  <CountrySelector
                    countries={countries}
                    selectedCountry={selectedCountry}
                    onSelectCountry={setSelectedCountry}
                  />
                  <div className="border-t border-gray-100"></div>
                  <FilterButtons
                    categories={uniqueCategories.length > 0 ? uniqueCategories : categories}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                  />
                </div>
              </div>
            </div>

            {/* Results Grid */}
            <div className="lg:col-span-9">
              <div className="mb-8 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedCountry || selectedCategory ? 'Filtered Results' : 'All Places'}
                </h3>
                <span className="text-gray-500">
                  {filteredPlaces.length} {filteredPlaces.length === 1 ? 'place' : 'places'}
                </span>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-32">
                  <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-black mb-4"></div>
                  <p className="text-gray-500">Loading destinations...</p>
                </div>
              ) : filteredPlaces.length === 0 ? (
                <div className="bg-white rounded-3xl p-16 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No places found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your filters</p>
                  <button
                    onClick={() => { setSelectedCountry(''); setSelectedCategory(''); }}
                    className="text-black font-bold border-b-2 border-black hover:text-gray-600 hover:border-gray-600 transition-colors"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredPlaces.map((place) => (
                    <PlaceCard key={place._id} place={place} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-32 bg-black text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-6xl md:text-7xl font-bold mb-8">Ready to explore?</h2>
          <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-light">
            Start planning your next adventure today and discover the world's most amazing destinations
          </p>
          <Link
            to="/itinerary"
            className="inline-block bg-white text-black px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-2xl"
          >
            Plan Your Trip
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;