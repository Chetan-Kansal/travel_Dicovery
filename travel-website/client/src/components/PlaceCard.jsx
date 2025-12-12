import React from 'react';
import { Link } from 'react-router-dom';

const PlaceCard = ({ place, large = false }) => {
  const cardHeight = large ? 'h-[600px]' : 'h-[450px]';

  return (
    <Link to={`/place/${place._id}`}>
      <div className={`group relative ${cardHeight} w-full overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-500 hover:scale-[1.02]`}>
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={place.image}
            alt={place.name}
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/800x600?text=' + encodeURIComponent(place.name);
            }}
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

        {/* Category Badge */}
        <div className="absolute top-6 left-6 z-10">
          <span className="bg-white/10 backdrop-blur-xl text-white px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase border border-white/20">
            {place.category}
          </span>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
          <div className="flex items-center gap-2 mb-4 text-white/80 text-sm font-medium">
            <span>📍</span>
            <span>{place.country}</span>
          </div>

          <h3 className={`${large ? 'text-4xl md:text-5xl' : 'text-3xl'} font-bold text-white mb-4 leading-tight`}>
            {place.name}
          </h3>

          <p className="text-gray-200 text-sm mb-6 line-clamp-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 font-light leading-relaxed">
            {place.description}
          </p>

          <div className="inline-flex items-center text-white font-bold opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
            Explore <span className="ml-2">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PlaceCard;