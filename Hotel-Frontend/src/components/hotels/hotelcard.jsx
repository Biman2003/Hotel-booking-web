import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Heart } from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';

const HotelCard = ({ hotel }) => {
  const { formatPrice } = useCurrency();
  const isBestseller = hotel.rating >= 4.8;
  const isPopular = hotel.rating >= 4.5 && hotel.rating < 4.8;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={hotel.images && hotel.images[0] ? hotel.images[0] : "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop"} 
          alt={hotel.name} 
          className="w-full h-full object-cover transition-transform duration-700"
        />
        {/* Heart Icon */}
        <button className="absolute top-3 right-3 text-white hover:text-red-500 transition-colors z-10">
          <Heart size={20} className="drop-shadow-md" />
        </button>
        
        {/* Badges */}
        {isBestseller && (
          <div className="absolute bottom-3 left-3 bg-[#D97706] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
            Bestseller
          </div>
        )}
        {!isBestseller && isPopular && (
          <div className="absolute bottom-3 left-3 bg-[#EAB308] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
            Popular
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-[15px] font-serif text-gray-900 font-bold mb-1 leading-tight">{hotel.name}</h3>
        <p className="text-gray-500 text-[11px] flex items-center space-x-1 mb-2">
          <MapPin size={12} /> <span>{hotel.location?.city || hotel.location}, {hotel.location?.country}</span>
        </p>
        
        <div className="flex items-center space-x-1 mb-4">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(hotel.rating || 5) ? "text-[#D4AF37] fill-[#D4AF37]" : "text-gray-300 fill-gray-300"} />
            ))}
          </div>
          <span className="text-gray-600 text-[11px] font-medium ml-1">{hotel.rating || "5.0"} ({(hotel.reviews || 245)})</span>
        </div>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-baseline space-x-1">
            <span className="text-lg font-bold text-gray-900">{formatPrice(hotel.price || 220)}</span>
            <span className="text-gray-500 text-[11px]">/ night</span>
          </div>
          <Link to={`/hotels/${hotel._id || hotel.id}`} className="text-[11px] font-bold text-[#C19B76] border border-[#C19B76] px-3 py-1.5 rounded hover:bg-[#C19B76] hover:text-white transition-colors">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
