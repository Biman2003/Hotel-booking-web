import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/footer';
import HotelSearch from '../components/hotels/HotelSearch';
import HotelFilter from '../components/hotels/HotelFilter';
import HotelGrid from '../components/hotels/HotelGrid';
import { Wifi, Coffee, Waves, Dumbbell } from 'lucide-react';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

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
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      <Navbar />
      
      <HotelSearch />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-20 mt-12 mb-20 flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-1/4">
          <HotelFilter />
        </aside>

        <main className="w-full lg:w-3/4">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4AF37]"></div>
            </div>
          ) : hotels.length > 0 ? (
            <HotelGrid hotels={hotels} />
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-serif text-slate-800">No hotels found.</h3>
              <p className="text-slate-500 mt-2">Try adjusting your search filters.</p>
            </div>
          )}
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default Hotels;
