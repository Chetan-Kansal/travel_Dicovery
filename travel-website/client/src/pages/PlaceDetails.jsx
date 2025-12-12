import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPlaceById, addToItinerary } from '../api/api';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const PlaceDetails = () => {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const getPlace = async () => {
      try {
        const data = await fetchPlaceById(id);
        setPlace(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching place details:', error);
        setLoading(false);
      }
    };
    getPlace();
  }, [id]);

  const handleAddToItinerary = async () => {
    try {
      setAdded(true);
      await addToItinerary('user123', [place._id]);
      // Keep the success state for 3 seconds
      setTimeout(() => setAdded(false), 3000);
    } catch (error) {
      console.error('Error adding to itinerary:', error);
      setAdded(false);
      alert('❌ Failed to add to itinerary');
    }
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `Check out ${place.name} - ${place.description.substring(0, 100)}...`;

    switch (platform) {
      case 'copy':
        navigator.clipboard.writeText(url);
        alert('✓ Link copied to clipboard!');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(place.name)}&body=${encodeURIComponent(text + '\n\n' + url)}`;
        break;
      default:
        break;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white pt-24">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-black mb-4 mx-auto"></div>
          <p className="text-gray-600">Loading destination...</p>
        </div>
      </div>
    );
  }

  if (!place) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white pt-24">
        <div className="text-center">
          <div className="text-6xl mb-6">🗺️</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Destination not found</h2>
          <Link to="/explore" className="text-black font-bold border-b-2 border-black hover:text-gray-600 hover:border-gray-600 transition-colors">
            ← Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Full-Width Hero */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-12">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider border border-white/30">
                {place.category}
              </span>
              <span className="text-white/90 text-lg">📍 {place.country}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
              {place.name}
            </h1>
            <p className="text-xl text-white/90 max-w-3xl font-light">
              {place.description}
            </p>
          </div>
        </div>

        {/* Floating Add Button */}
        <div className="absolute top-32 right-8">
          <button
            onClick={handleAddToItinerary}
            disabled={added}
            className={`px-8 py-4 rounded-full font-bold shadow-2xl transition-all duration-500 transform ${added
              ? 'bg-green-500 text-white scale-110 animate-pulse'
              : 'bg-white text-black hover:bg-gray-100 hover:scale-105'
              }`}
          >
            {added ? (
              <span className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                Added to Itinerary
              </span>
            ) : (
              '+ Add to Itinerary'
            )}
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 py-16 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {place.description}
              </p>
            </div>

            {/* Details Grid */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-2xl p-6">
                  <div className="text-3xl mb-2">🌍</div>
                  <div className="text-sm text-gray-600 mb-1">Country</div>
                  <div className="text-lg font-bold text-gray-900">{place.country}</div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <div className="text-3xl mb-2">📍</div>
                  <div className="text-sm text-gray-600 mb-1">State/Region</div>
                  <div className="text-lg font-bold text-gray-900">{place.state}</div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <div className="text-3xl mb-2">🏷️</div>
                  <div className="text-sm text-gray-600 mb-1">Category</div>
                  <div className="text-lg font-bold text-gray-900">{place.category}</div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <div className="text-3xl mb-2">🕐</div>
                  <div className="text-sm text-gray-600 mb-1">Opening Hours</div>
                  <div className="text-lg font-bold text-gray-900">{place.openingHours}</div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Location</h2>
              <div className="rounded-3xl overflow-hidden shadow-lg h-[400px]">
                <MapContainer
                  center={[place.latitude, place.longitude]}
                  zoom={13}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <Marker position={[place.latitude, place.longitude]}>
                    <Popup>{place.name}</Popup>
                  </Marker>
                </MapContainer>
              </div>
              <div className="mt-4 text-sm text-gray-600">
                Coordinates: {place.latitude.toFixed(4)}°, {place.longitude.toFixed(4)}°
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Quick Info Card */}
              <div className="bg-black text-white rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-6">Plan Your Visit</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Best Time</div>
                    <div className="font-medium">Year-round</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Duration</div>
                    <div className="font-medium">2-3 hours</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Entry Fee</div>
                    <div className="font-medium">Varies</div>
                  </div>
                </div>
                <button
                  onClick={handleAddToItinerary}
                  disabled={added}
                  className={`w-full mt-6 px-6 py-3 rounded-full font-bold transition-all duration-500 ${added
                    ? 'bg-green-500 text-white animate-pulse'
                    : 'bg-white text-black hover:bg-gray-100'
                    }`}
                >
                  {added ? '✓ Added!' : 'Add to Itinerary'}
                </button>
              </div>

              {/* Share Card */}
              <div className="bg-gray-50 rounded-3xl p-8">
                <h3 className="text-lg font-bold mb-4">Share this place</h3>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleShare('copy')}
                    className="w-12 h-12 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center text-xl transition-colors shadow-sm"
                    title="Copy link"
                  >
                    🔗
                  </button>
                  <button
                    onClick={() => handleShare('twitter')}
                    className="w-12 h-12 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center text-xl transition-colors shadow-sm"
                    title="Share on Twitter"
                  >
                    🐦
                  </button>
                  <button
                    onClick={() => handleShare('facebook')}
                    className="w-12 h-12 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center text-xl transition-colors shadow-sm"
                    title="Share on Facebook"
                  >
                    📱
                  </button>
                  <button
                    onClick={() => handleShare('email')}
                    className="w-12 h-12 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center text-xl transition-colors shadow-sm"
                    title="Share via email"
                  >
                    ✉️
                  </button>
                </div>
              </div>

              {/* Back Link */}
              <Link
                to="/explore"
                className="block text-center text-black font-bold hover:text-gray-600 transition-colors"
              >
                ← Back to Explore
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceDetails;