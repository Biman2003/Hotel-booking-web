import React from 'react';
import { Link } from 'react-router-dom';
import { Maximize, Eye, BedDouble, Users, ArrowRight } from 'lucide-react';
import RoomAmenities from './RoomAmenities';
import { useCurrency } from '../../context/CurrencyContext';

const RoomCard = ({ room, index = 0 }) => {
  const { formatPrice } = useCurrency();
  return (
    <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}>
      <div className="w-full lg:w-1/2 relative group overflow-hidden rounded-2xl shadow-xl">
        <div className="aspect-[4/3] w-full">
          <img 
            src={room.images && room.images[0] ? room.images[0] : "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop"} 
            alt={room.title || room.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
          />
        </div>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg flex flex-col items-center shadow-sm">
          <span className="text-sm text-gray-500 font-medium">Starting from</span>
          <span className="text-xl font-bold text-gray-900">{formatPrice(room.pricePerNight || room.price)}</span>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <h2 className="text-3xl lg:text-4xl font-serif text-gray-900 mb-4">{room.title || room.name}</h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          {room.description}
        </p>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="flex items-center space-x-3 text-gray-700">
            <div className="bg-[#C19B76]/10 p-2 rounded-md"><Maximize size={18} className="text-[#C19B76]"/></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Size</p>
              <p className="font-medium text-sm">{room.size || '45 sq.m'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-gray-700">
            <div className="bg-[#C19B76]/10 p-2 rounded-md"><Eye size={18} className="text-[#C19B76]"/></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">View</p>
              <p className="font-medium text-sm line-clamp-1">{room.view || 'City View'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-gray-700">
            <div className="bg-[#C19B76]/10 p-2 rounded-md"><BedDouble size={18} className="text-[#C19B76]"/></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Bed</p>
              <p className="font-medium text-sm line-clamp-1">{room.bedType || room.bed}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-gray-700">
            <div className="bg-[#C19B76]/10 p-2 rounded-md"><Users size={18} className="text-[#C19B76]"/></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Guests</p>
              <p className="font-medium text-sm">
                {(room.maxGuests?.adults || 0) + (room.maxGuests?.children || 0) || room.guests} Guests
              </p>
            </div>
          </div>
        </div>
        
        {/* If amenities exists, map them, else don't fail */}
        {room.amenities && <RoomAmenities amenities={room.amenities} />}
        
        <div className="flex items-center gap-4">
          <Link to={`/checkout?roomId=${room._id || room.id}`} className="flex-1 bg-gradient-to-r from-[#C19B76] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#E5C158] text-slate-900 py-3.5 rounded-lg font-bold transition-all shadow-lg shadow-[#D4AF37]/20 text-center block">
            Book This Room
          </Link>
          <Link to={`/rooms/${room._id || room.id}`} className="flex items-center justify-center space-x-2 bg-transparent border-2 border-gray-200 hover:border-[#C19B76] text-gray-700 hover:text-[#C19B76] px-6 py-3.5 rounded-lg font-medium transition-colors">
            <span>Details</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
