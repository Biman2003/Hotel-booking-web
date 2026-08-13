import React, { useState, useEffect } from 'react';
import { ArrowRight, Heart, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const FeaturedHotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        // Fetch hotels, eventually you might want an endpoint like /hotels?isFeatured=true
        const response = await api.get('/hotels');
        // Just take the first 3 for now as featured
        setHotels(response.data.data.hotels.slice(0, 3));
      } catch (err) {
        console.error('Failed to fetch featured hotels', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <section className="py-20 px-4 lg:px-20 max-w-7xl mx-auto bg-[#FDFBF7]">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900">Featured Hotels</h2>
        </div>
        <a href="#" className="hidden md:flex items-center space-x-2 text-[#C19B76] hover:text-[#a88562] font-medium group transition-colors">
          <span>View All Hotels</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4AF37]"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map(hotel => (
            <Link to={`/hotels/${hotel._id || hotel.id}`} key={hotel._id || hotel.id} className="group cursor-pointer block">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4">
                <img 
                  src={hotel.images && hotel.images[0] ? hotel.images[0] : "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop"} 
                  alt={hotel.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <button className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 backdrop-blur-sm p-2 rounded-full transition-colors text-white z-10" onClick={(e) => e.preventDefault()}>
                  <Heart size={20} />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="px-1">
                <h3 className="text-xl font-serif text-gray-900 mb-1 group-hover:text-[#C19B76] transition-colors">{hotel.name}</h3>
                <p className="text-gray-500 text-sm flex items-center space-x-1">
                  <MapPin size={14} /> <span>{hotel.location?.city || hotel.location}, {hotel.location?.country}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
      
      <div className="mt-8 text-center md:hidden">
        <a href="#" className="inline-flex items-center space-x-2 text-[#C19B76] font-medium">
          <span>View All Hotels</span>
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
};

export default FeaturedHotels;
