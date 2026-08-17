import React from 'react';
import { Star } from 'lucide-react';

const HotelFilter = ({ filters = { minPrice: 0, maxPrice: 2000, starRating: [], amenities: [] }, setFilters = () => {} }) => {
  const handleClearAll = () => {
    setFilters({
      minPrice: 0,
      maxPrice: 2000,
      starRating: [],
      amenities: []
    });
  };

  const handleStarToggle = (rating) => {
    setFilters(prev => {
      const newStars = prev.starRating.includes(rating) 
        ? prev.starRating.filter(r => r !== rating)
        : [...prev.starRating, rating];
      return { ...prev, starRating: newStars };
    });
  };

  const handleAmenityToggle = (amenity) => {
    setFilters(prev => {
      const newAmenities = prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity];
      return { ...prev, amenities: newAmenities };
    });
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
        <h3 className="text-sm font-bold text-gray-900 tracking-wider">FILTERS</h3>
        <button onClick={handleClearAll} className="text-sm text-[#C19B76] hover:text-[#a88562] font-medium transition-colors">Clear All</button>
      </div>

      {/* Price Range */}
      <div className="mb-10">
        <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-5">Price Range</h4>
        <div className="flex items-center space-x-4">
          <div className="flex flex-col w-1/2">
            <span className="text-[10px] font-bold text-gray-500 uppercase mb-1">Min</span>
            <div className="flex items-center border border-gray-200 rounded px-2 focus-within:border-[#C19B76] transition-colors">
              <span className="text-gray-500 text-sm">$</span>
              <input 
                type="number" 
                min="0"
                value={filters.minPrice === 0 ? '' : filters.minPrice} 
                onChange={(e) => setFilters(prev => ({...prev, minPrice: Number(e.target.value)}))}
                className="w-full p-2 outline-none text-sm text-gray-700 bg-transparent"
                placeholder="0"
              />
            </div>
          </div>
          <div className="flex flex-col w-1/2">
            <span className="text-[10px] font-bold text-gray-500 uppercase mb-1">Max</span>
            <div className="flex items-center border border-gray-200 rounded px-2 focus-within:border-[#C19B76] transition-colors">
              <span className="text-gray-500 text-sm">$</span>
              <input 
                type="number" 
                min="0"
                value={filters.maxPrice === 2000 ? '' : filters.maxPrice} 
                onChange={(e) => setFilters(prev => ({...prev, maxPrice: Number(e.target.value)}))}
                className="w-full p-2 outline-none text-sm text-gray-700 bg-transparent"
                placeholder="2000+"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Star Rating */}
      <div className="mb-10 border-t border-gray-100 pt-8">
        <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4">Star Rating</h4>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map(rating => (
            <label key={rating} className="flex items-center space-x-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={filters.starRating.includes(rating)}
                onChange={() => handleStarToggle(rating)}
                className="w-4 h-4 text-[#C19B76] border-gray-300 rounded focus:ring-[#C19B76] cursor-pointer" 
              />
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < rating ? "text-[#D4AF37] fill-[#D4AF37]" : "text-gray-300 fill-gray-300"} />
                ))}
              </div>
              <span className="text-gray-500 text-xs font-medium">({rating})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amenities Filter */}
      <div className="border-t border-gray-100 pt-8">
        <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4">Amenities</h4>
        <div className="space-y-4">
          {['Free WiFi', 'Swimming Pool', 'Spa & Wellness', 'Restaurant', 'Airport Pickup'].map(amenity => (
            <label key={amenity} className="flex items-center space-x-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={filters.amenities.includes(amenity)}
                onChange={() => handleAmenityToggle(amenity)}
                className="w-4 h-4 text-[#C19B76] border-gray-300 rounded focus:ring-[#C19B76] cursor-pointer" 
              />
              <span className="text-gray-700 text-sm group-hover:text-[#C19B76] transition-colors font-medium">{amenity}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HotelFilter;
