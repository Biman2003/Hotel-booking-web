import React, { useState, useEffect } from 'react';
import { ArrowRight, BedDouble, Users, Maximize } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useCurrency } from '../../context/CurrencyContext';

const LuxuryRooms = () => {
  const { formatPrice } = useCurrency();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await api.get('/rooms/all'); 
        setRooms(response.data.data.rooms.slice(0, 2)); // take 2 for luxury
      } catch (err) {
        console.error('Failed to fetch rooms', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  return (
    <section className="bg-slate-50 py-20 px-4 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#C19B76] font-bold text-sm tracking-widest uppercase mb-2 block">Discover Our</span>
          <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-6">Luxury Rooms</h2>
          <div className="w-16 h-0.5 bg-[#C19B76] mx-auto"></div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4AF37]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {rooms.map(room => (
              <div key={room._id || room.id} className="bg-white rounded-2xl overflow-hidden shadow-xl group flex flex-col sm:flex-row">
                <div className="w-full sm:w-1/2 relative overflow-hidden h-64 sm:h-auto">
                  <img 
                    src={room.images && room.images[0] ? room.images[0] : "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"} 
                    alt={room.title || room.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="w-full sm:w-1/2 p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-serif text-gray-900 mb-2 group-hover:text-[#C19B76] transition-colors">{room.title || room.name}</h3>
                  <div className="text-[#C19B76] font-bold text-xl mb-6">{formatPrice(room.pricePerNight || room.price)} <span className="text-gray-400 text-sm font-normal">/ night</span></div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center text-gray-500 text-sm">
                      <Maximize size={16} className="text-[#C19B76] mr-2" />
                      {room.size || "65 sqm"}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Users size={16} className="text-[#C19B76] mr-2" />
                      {(room.maxGuests?.adults || 0) + (room.maxGuests?.children || 0) || room.capacity || 2} Guests
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <BedDouble size={16} className="text-[#C19B76] mr-2" />
                      {room.bedType || 'King Bed'}
                    </div>
                  </div>
                  
                  <Link to={`/rooms/${room._id || room.id}`} className="flex items-center space-x-2 text-slate-900 font-bold group/btn">
                    <span>View Details</span>
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform text-[#C19B76]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default LuxuryRooms;
