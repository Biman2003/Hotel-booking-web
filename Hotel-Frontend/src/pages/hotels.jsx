import React, { useState, useEffect } from 'react';
import api from '../services/api';
import HotelSearch from '../components/hotels/HotelSearch';
import HotelFilter from '../components/hotels/HotelFilter';
import HotelGrid from '../components/hotels/HotelGrid';
import { Wifi, Coffee, Waves, Dumbbell } from 'lucide-react';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 2000,
    starRating: [],
    amenities: []
  });

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await api.get('/hotels');
        setHotels(response.data.data.hotels);
      } catch (err) {
        console.error('Failed to fetch hotels', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  const filteredHotels = hotels.filter((hotel) => {
    const price = hotel.price || 0;
    if (price < filters.minPrice || price > filters.maxPrice) return false;

    if (filters.starRating.length > 0) {
      const hotelRating = Math.floor(hotel.rating || 5);
      if (!filters.starRating.includes(hotelRating)) return false;
    }

    if (filters.amenities.length > 0) {
      const hotelAmenities = hotel.amenities || [];
      const hasAllAmenities = filters.amenities.every(amenity => hotelAmenities.includes(amenity));
      if (!hasAllAmenities) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      
      <HotelSearch />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-20 mt-12 mb-20 flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-1/4">
          <HotelFilter filters={filters} setFilters={setFilters} />
        </aside>

        <main className="w-full lg:w-3/4">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4AF37]"></div>
            </div>
          ) : filteredHotels.length > 0 ? (
            <HotelGrid hotels={filteredHotels} />
          ) : (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-serif text-slate-800">No hotels found.</h3>
              <p className="text-slate-500 mt-2">Try adjusting your search filters to find what you're looking for.</p>
              <button 
                onClick={() => setFilters({ minPrice: 0, maxPrice: 2000, starRating: [], amenities: [] })}
                className="mt-6 text-sm font-bold text-[#C19B76] border border-[#C19B76] px-6 py-2 rounded hover:bg-[#C19B76] hover:text-white transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>
      
    </div>
  );
};

export default Hotels;
