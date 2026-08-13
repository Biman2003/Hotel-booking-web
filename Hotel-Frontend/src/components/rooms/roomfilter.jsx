import React from 'react';

const RoomFilter = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-xl font-serif text-gray-900 mb-6">Filter Rooms</h3>
      
      <div className="mb-6">
        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Guests</h4>
        <select className="w-full border border-gray-200 text-gray-700 py-2 px-4 rounded-md bg-white focus:outline-none focus:border-[#C19B76]">
          <option>1-2 Guests</option>
          <option>3-4 Guests</option>
          <option>5+ Guests</option>
        </select>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Room Type</h4>
        <div className="space-y-3">
          {['Standard', 'Deluxe', 'Suite', 'Penthouse'].map(type => (
            <label key={type} className="flex items-center space-x-3 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 text-[#C19B76] border-gray-300 rounded focus:ring-[#C19B76]" />
              <span className="text-gray-600 group-hover:text-[#C19B76] transition-colors">{type}</span>
            </label>
          ))}
        </div>
      </div>
      
      <button className="w-full bg-[#1a1a1a] hover:bg-black text-white py-3 rounded-md font-semibold transition-colors">
        APPLY FILTERS
      </button>
    </div>
  );
};

export default RoomFilter;
