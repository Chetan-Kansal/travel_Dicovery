import React from 'react';

const FilterButtons = ({ categories, selectedCategory, onSelectCategory }) => {
  const categoryIcons = {
    'Historical': '🏛️',
    'Religious': '🕌',
    'Modern': '🏙️',
    'Nature': '🌿',
    'Fun': '🎉',
    'Heritage': '🏰',
    'Archaeological': '⚱️'
  };

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Categories</h4>
      <div className="space-y-2">
        <button
          onClick={() => onSelectCategory('')}
          className={`w-full px-4 py-3 rounded-xl font-medium transition-all duration-300 text-left flex items-center gap-3 ${selectedCategory === ''
              ? 'bg-black text-white shadow-lg transform scale-[1.02]'
              : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md border border-gray-200'
            }`}
        >
          <span className="text-lg">✨</span>
          <span>All Categories</span>
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`w-full px-4 py-3 rounded-xl font-medium transition-all duration-300 text-left flex items-center gap-3 ${selectedCategory === cat
                ? 'bg-black text-white shadow-lg transform scale-[1.02]'
                : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md border border-gray-200'
              }`}
          >
            <span className="text-lg">{categoryIcons[cat] || '📍'}</span>
            <span>{cat}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterButtons;