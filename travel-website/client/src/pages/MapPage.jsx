import React, { useState, useEffect } from 'react';
import { fetchPlaces } from '../api/api';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { Link } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';

const MapPage = () => {
  const [places, setPlaces] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPlaces = async () => {
      try {
        setLoading(true);
        const data = await fetchPlaces();
        setPlaces(data);
        
        // Extract unique countries
        const uniqueCountries = [...new Set(data.map(place => place.country))].sort();
        setCountries(uniqueCountries);
      } catch (error) {
        console.error('Error fetching places:', error);
      } finally {
        setLoading(false);
      }
    };

    getPlaces();
  }, []);

  const filteredPlaces = selectedCountry 
    ? places.filter(place => place.country === selectedCountry)
    : places;

  // Calculate center point based on filtered places
  const getMapCenter = () => {
    if (filteredPlaces.length === 0) return [20, 77]; // Default (India)
    
    const avgLat = filteredPlaces.reduce((sum, p) => sum + p.latitude, 0) / filteredPlaces.length;
    const avgLng = filteredPlaces.reduce((sum, p) => sum + p.longitude, 0) / filteredPlaces.length;
    return [avgLat, avgLng];
  };

  const getMapZoom = () => {
    if (selectedCountry) return 6;
    return 3;
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Historical': '#ef4444',
      'Religious': '#f59e0b',
      'Modern': '#3b82f6',
      'Nature': '#10b981',
      'Fun': '#ec4899',
      'Heritage': '#8b5cf6',
      'Archaeological': '#d97706'
    };
    return colors[category] || '#6b7280';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-900 text-white py-12">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-2">🗺️ Interactive Map</h1>
          <p className="text-lg">Explore heritage places and famous locations on the map</p>
        </div>
      </div>

      {/* Controls */}
      <div className="container mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <label className="block text-lg font-semibold text-gray-800 mb-3">
            Filter by Country:
          </label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full max-w-md px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600 text-gray-800 font-semibold"
          >
            <option value="">-- All Countries --</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Map Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
            <p className="text-gray-700"><strong>Places on Map:</strong> {filteredPlaces.length}</p>
          </div>
          <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
            <p className="text-gray-700"><strong>Total Places in Database:</strong> {places.length}</p>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="container mx-auto px-4 pb-12">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="h-96 flex items-center justify-center">
              <p className="text-gray-600">Loading map...</p>
            </div>
          ) : filteredPlaces.length === 0 ? (
            <div className="h-96 flex items-center justify-center bg-gray-100">
              <p className="text-gray-600 text-lg">No places found for the selected country</p>
            </div>
          ) : (
            <MapContainer
              center={getMapCenter()}
              zoom={getMapZoom()}
              style={{ height: '600px', width: '100%' }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {filteredPlaces.map((place) => (
                <div key={place._id}>
                  <Marker
                    position={[place.latitude, place.longitude]}
                    title={place.name}
                  >
                    <Popup>
                      <div className="w-48">
                        <h3 className="font-bold text-gray-800 mb-2">{place.name}</h3>
                        <p className="text-sm text-gray-600 mb-1">
                          <strong>Country:</strong> {place.country}
                        </p>
                        {place.state && (
                          <p className="text-sm text-gray-600 mb-1">
                            <strong>State:</strong> {place.state}
                          </p>
                        )}
                        <p className="text-sm text-gray-600 mb-3">
                          <strong>Category:</strong> {place.category}
                        </p>
                        <Link
                          to={`/place/${place._id}`}
                          className="text-blue-600 hover:underline text-sm font-semibold"
                        >
                          View Details →
                        </Link>
                      </div>
                    </Popup>
                  </Marker>
                  
                  {/* Optional: Add circles for visual emphasis */}
                  <Circle
                    center={[place.latitude, place.longitude]}
                    radius={50000}
                    pathOptions={{
                      color: getCategoryColor(place.category),
                      weight: 1,
                      opacity: 0.2,
                      fillOpacity: 0.1,
                    }}
                  />
                </div>
              ))}
            </MapContainer>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="container mx-auto px-4 pb-12">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">📍 Category Legend</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries({
              'Historical': '#ef4444',
              'Religious': '#f59e0b',
              'Modern': '#3b82f6',
              'Nature': '#10b981',
              'Fun': '#ec4899',
              'Heritage': '#8b5cf6',
              'Archaeological': '#d97706'
            }).map(([category, color]) => (
              <div key={category} className="flex items-center">
                <div 
                  className="w-4 h-4 rounded-full mr-2"
                  style={{ backgroundColor: color }}
                ></div>
                <span className="text-gray-700 text-sm">{category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;