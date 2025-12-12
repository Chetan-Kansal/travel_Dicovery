import React, { useState } from 'react';

const CountrySelector = ({ countries, selectedCountry, onSelectCountry }) => {
  const [showAll, setShowAll] = useState(false);

  const countryFlags = {
    'India': '🇮🇳',
    'Cambodia': '🇰🇭',
    'China': '🇨🇳',
    'United States': '🇺🇸',
    'Peru': '🇵🇪',
    'Italy': '🇮🇹',
    'Greece': '🇬🇷',
    'Egypt': '🇪🇬',
    'France': '🇫🇷',
    'Japan': '🇯🇵',
    'Brazil': '🇧🇷',
    'Jordan': '🇯🇴',
    'Australia': '🇦🇺',
    'UAE': '🇦🇪',
    'Canada': '🇨🇦',
    'Spain': '🇪🇸',
    'United Kingdom': '🇬🇧',
    'Germany': '🇩🇪',
    'Iceland': '🇮🇸',
    'Zimbabwe': '🇿🇼',
    'Turkey': '🇹🇷',
    'Indonesia': '🇮🇩',
    'New Zealand': '🇳🇿',
    'Mexico': '🇲🇽'
  };

  const displayedCountries = showAll ? countries : countries.slice(0, 5);

  return (
    <div>
      <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Countries</h4>
      <div className="space-y-2">
        <button
          onClick={() => onSelectCountry('')}
          className={`w-full px-4 py-3 rounded-xl font-medium transition-all duration-300 text-left flex items-center gap-3 ${selectedCountry === ''
            ? 'bg-black text-white shadow-lg transform scale-[1.02]'
            : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md border border-gray-200'
            }`}
        >
          <span className="text-lg">🌍</span>
          <span>All Countries</span>
        </button>

        {displayedCountries.map((country) => (
          <button
            key={country}
            onClick={() => onSelectCountry(country)}
            className={`w-full px-4 py-3 rounded-xl font-medium transition-all duration-300 text-left flex items-center gap-3 ${selectedCountry === country
              ? 'bg-black text-white shadow-lg transform scale-[1.02]'
              : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md border border-gray-200'
              }`}
          >
            <span className="text-lg">{countryFlags[country] || '📍'}</span>
            <span className="truncate">{country}</span>
          </button>
        ))}

        {countries.length > 5 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-full px-4 py-2 text-sm text-gray-600 hover:text-black font-medium transition-colors"
          >
            {showAll ? '− Show Less' : `+ Show ${countries.length - 5} More`}
          </button>
        )}
      </div>
    </div>
  );
};

export default CountrySelector;
