import React from 'react';
import HotelCard from './HotelCard';
import Pagination from '../common/pagination';

const HotelGrid = ({ hotels = [] }) => {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <p className="text-gray-900 font-serif text-lg">Showing <span className="font-semibold">{Math.min(12, hotels.length)}</span> of <span className="font-semibold">{hotels.length}</span> hotels</p>
        <div className="flex items-center space-x-2">
          <span className="text-gray-500 text-sm">Sort by:</span>
          <select className="border border-gray-200 text-gray-900 font-medium py-2 px-3 rounded text-sm bg-white focus:outline-none focus:border-[#C19B76]">
            <option>Popularity</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {hotels.map(hotel => (
          <HotelCard key={hotel.id || hotel._id} hotel={hotel} />
        ))}
      </div>
      
      <div className="mt-12 flex justify-center">
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors">&larr;</button>
          <button className="w-8 h-8 flex items-center justify-center bg-[#C19B76] text-white rounded text-sm font-medium">1</button>
          <button className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-sm font-medium transition-colors">2</button>
          <button className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-sm font-medium transition-colors">3</button>
          <button className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-sm font-medium transition-colors">4</button>
          <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors">&rarr;</button>
        </div>
      </div>
    </div>
  );
};

export default HotelGrid;
