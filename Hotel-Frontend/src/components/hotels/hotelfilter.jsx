import React from 'react';
import { Star } from 'lucide-react';

const HotelFilter = () => {
  return (
    <div className="bg-white p-6 md:p-8">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
        <h3 className="text-sm font-bold text-gray-900 tracking-wider">FILTERS</h3>
        <button className="text-sm text-[#C19B76] hover:text-[#a88562] font-medium transition-colors">Clear All</button>
      </div>
      
      {/* Price Range */}
      <div className="mb-10">
        <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-5">Price Range</h4>
        <div className="relative pt-1">
          <div className="overflow-hidden h-1.5 mb-4 text-xs flex rounded bg-gray-200">
            <div style={{ width: "100%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#C19B76]"></div>
          </div>
          <div className="absolute top-0 left-0 w-4 h-4 rounded-full bg-[#C19B76] shadow"></div>
          <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-[#C19B76] shadow"></div>
        </div>
        <div className="flex justify-between text-xs font-bold text-gray-700 mt-2">
          <span>$50</span>
          <span>$1000+</span>
        </div>
      </div>

      {/* Star Rating */}
      <div className="mb-10 border-t border-gray-100 pt-8">
        <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4">Star Rating</h4>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map(rating => (
            <label key={rating} className="flex items-center space-x-3 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 text-[#C19B76] border-gray-300 rounded focus:ring-[#C19B76]" />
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
              <input type="checkbox" className="w-4 h-4 text-[#C19B76] border-gray-300 rounded focus:ring-[#C19B76]" />
              <span className="text-gray-700 text-sm group-hover:text-[#C19B76] transition-colors font-medium">{amenity}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HotelFilter;
