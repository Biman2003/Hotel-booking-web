import React, { useState, useMemo } from 'react';
import HotelCard from './hotelcard';

const HotelGrid = ({ hotels = [] }) => {
  const [sortOption, setSortOption] = useState('Popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Apply sorting
  const sortedHotels = useMemo(() => {
    let sorted = [...hotels];
    switch (sortOption) {
      case 'Price: Low to High':
        sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'Price: High to Low':
        sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'Highest Rated':
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'Popularity':
      default:
        // Assume popularity is based on reviews count or default order
        sorted.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        break;
    }
    return sorted;
  }, [hotels, sortOption]);

  // Apply pagination
  const totalPages = Math.ceil(sortedHotels.length / itemsPerPage);
  const currentHotels = sortedHotels.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <p className="text-gray-900 font-serif text-lg">
          Showing <span className="font-semibold">{currentHotels.length}</span> of <span className="font-semibold">{hotels.length}</span> hotels
        </p>
        <div className="flex items-center space-x-2">
          <span className="text-gray-500 text-sm">Sort by:</span>
          <select 
            value={sortOption}
            onChange={(e) => { setSortOption(e.target.value); setCurrentPage(1); }}
            className="border border-gray-200 text-gray-900 font-medium py-2 px-3 rounded text-sm bg-white focus:outline-none focus:border-[#C19B76]"
          >
            <option>Popularity</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {currentHotels.map(hotel => (
          <HotelCard key={hotel.id || hotel._id} hotel={hotel} />
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className="mt-12 flex justify-center">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`p-2 transition-colors ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-400 hover:text-gray-900'}`}
            >
              &larr;
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button 
                key={i}
                onClick={() => handlePageChange(i + 1)}
                className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-colors ${
                  currentPage === i + 1 
                    ? 'bg-[#C19B76] text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`p-2 transition-colors ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-400 hover:text-gray-900'}`}
            >
              &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelGrid;
