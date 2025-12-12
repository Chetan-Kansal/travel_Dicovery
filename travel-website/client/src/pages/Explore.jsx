import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchPlaces } from '../api/api';
import PlaceCard from '../components/PlaceCard';
import FilterButtons from '../components/FilterButtons';
import CountrySelector from '../components/CountrySelector';

const Explore = () => {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get('search');
    if (searchParam) {
      setSearch(searchParam);
    }
  }, [location.search]);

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

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const filteredPlaces = places.filter(
    (place) =>
      place.name.toLowerCase().includes(search.toLowerCase()) &&
      (selectedCountry === '' || place.country === selectedCountry) &&
      (selectedCategory === '' || place.category === selectedCategory)
  );

  const categories = ['Historical', 'Religious', 'Modern', 'Nature', 'Archaeological'];
  const uniqueCategories = [...new Set(places.map(place => place.category))].filter(cat => cat);

  const clearFilters = () => {
    setSearch('');
    setSelectedCountry('');
    setSelectedCategory('');
  };

  const hasActiveFilters = search || selectedCountry || selectedCategory;

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-gray-900 to-black text-white py-20 pt-32">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Explore Destinations</h1>
          <p className="text-xl text-gray-300 font-light">Discover 30 amazing places around the world</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-full p-3 flex items-center shadow-lg border border-gray-200">
              <div className="pl-6 text-2xl text-gray-400">🔍</div>
              <input
                type="text"
                placeholder="Search destinations..."
                className="flex-1 bg-transparent border-none px-6 py-4 text-gray-900 placeholder-gray-400 focus:outline-none text-lg"
                value={search}
                onChange={handleSearch}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="text-gray-400 hover:text-gray-600 px-4"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sidebar Filters */}
            <div className="lg:col-span-3">
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 sticky top-24">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-gray-600 hover:text-black font-medium transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="space-y-8">
                  <CountrySelector
                    countries={countries}
                    selectedCountry={selectedCountry}
                    onSelectCountry={setSelectedCountry}
                  />
                  <div className="border-t border-gray-200"></div>
                  <FilterButtons
                    categories={uniqueCategories.length > 0 ? uniqueCategories : categories}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                  />
                </div>

                {/* Active Filters */}
                {hasActiveFilters && (
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h4 className="text-sm font-bold text-gray-700 mb-3">Active Filters</h4>
                    <div className="flex flex-wrap gap-2">
                      {search && (
                        <span className="inline-flex items-center gap-2 bg-black text-white px-3 py-1.5 rounded-full text-sm">
                          Search: {search}
                          <button onClick={() => setSearch('')} className="hover:text-gray-300">✕</button>
                        </span>
                      )}
                      {selectedCountry && (
                        <span className="inline-flex items-center gap-2 bg-black text-white px-3 py-1.5 rounded-full text-sm">
                          {selectedCountry}
                          <button onClick={() => setSelectedCountry('')} className="hover:text-gray-300">✕</button>
                        </span>
                      )}
                      {selectedCategory && (
                        <span className="inline-flex items-center gap-2 bg-black text-white px-3 py-1.5 rounded-full text-sm">
                          {selectedCategory}
                          <button onClick={() => setSelectedCategory('')} className="hover:text-gray-300">✕</button>
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Results Grid */}
            <div className="lg:col-span-9">
              {/* Results Header */}
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {hasActiveFilters ? 'Search Results' : 'All Destinations'}
                  </h2>
                  <p className="text-gray-600">
                    {filteredPlaces.length} {filteredPlaces.length === 1 ? 'place' : 'places'} found
                  </p>
                </div>
              </div>

              {/* Loading State */}
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-gray-200 h-[450px] rounded-3xl"></div>
                    </div>
                  ))}
                </div>
              ) : filteredPlaces.length === 0 ? (
                /* Empty State */
                <div className="bg-gray-50 rounded-3xl p-16 text-center">
                  <div className="text-6xl mb-6">🔍</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No places found</h3>
                  <p className="text-gray-600 mb-8">
                    {hasActiveFilters
                      ? "Try adjusting your filters or search terms"
                      : "No destinations available"}
                  </p>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="inline-block bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              ) : (
                /* Results Grid - Masonry Style */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPlaces.map((place, index) => (
                    <div key={place._id} className={index % 7 === 0 ? 'md:col-span-2 md:row-span-1' : ''}>
                      <PlaceCard place={place} large={index % 7 === 0} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;