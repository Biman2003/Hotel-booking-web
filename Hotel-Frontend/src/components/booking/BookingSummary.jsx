import React from 'react';
import { CalendarDays, Users, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCurrency } from '../../context/CurrencyContext';

const BookingSummary = ({ room, hotel, bookingData, onConfirm, loading }) => {
  const { formatPrice } = useCurrency();
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-24">
      
      {/* Room Preview Image */}
      <div className="h-48 relative">
        <img 
          src={room?.images?.[0] || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"} 
          alt="Room" 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm text-xs font-bold text-gray-900">
          {room?.title || room?.name || 'Ocean View Suite'}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-serif text-gray-900 mb-1">{hotel?.name || 'The Grand Resort'}</h3>
        <p className="text-sm text-gray-500 mb-6">{hotel?.location?.city || hotel?.location}, {hotel?.location?.country}</p>

        {/* Booking Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Check-in</p>
            <p className="text-sm font-medium text-gray-900 flex items-center">
              <CalendarDays size={14} className="mr-1.5 text-[#C19B76]" /> {bookingData?.checkInDate || 'Oct 15, 2026'}
            </p>
            <p className="text-xs text-gray-500 mt-1">From 3:00 PM</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Check-out</p>
            <p className="text-sm font-medium text-gray-900 flex items-center">
              <CalendarDays size={14} className="mr-1.5 text-[#C19B76]" /> {bookingData?.checkOutDate || 'Oct 20, 2026'}
            </p>
            <p className="text-xs text-gray-500 mt-1">Until 11:00 AM</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-sm text-gray-700 mb-6 pb-6 border-b border-gray-100">
          <Users size={16} className="text-[#C19B76]" />
          <span className="font-medium">{bookingData?.guests?.adults || 2} Adults</span>
          <span className="text-gray-300">•</span>
          <span className="font-medium">{bookingData?.nights || 1} Nights</span>
        </div>

        {/* Price Breakdown */}
        <div className="space-y-3 mb-6">
          <h4 className="font-bold text-gray-900 mb-2">Price Summary</h4>
          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatPrice(room?.pricePerNight || 450)} x {bookingData?.nights || 1} nights</span>
            <span>{formatPrice((room?.pricePerNight || 450) * (bookingData?.nights || 1))}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Taxes & Fees (12%)</span>
            <span>{formatPrice(Math.round((room?.pricePerNight || 450) * (bookingData?.nights || 1) * 0.12))}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Resort Fee</span>
            <span>{formatPrice(50)}</span>
          </div>
        </div>

        {/* Total */}
        <div className="pt-4 border-t border-gray-100 mb-8 flex justify-between items-center">
          <div>
            <p className="text-lg font-bold text-gray-900">Total</p>
            <p className="text-xs text-gray-500">Includes all taxes and fees</p>
          </div>
          <p className="text-3xl font-serif text-[#C19B76] font-bold">
            {formatPrice((room?.pricePerNight || 450) * (bookingData?.nights || 1) + Math.round((room?.pricePerNight || 450) * (bookingData?.nights || 1) * 0.12) + 50)}
          </p>
        </div>

        <div className="flex items-start space-x-2 mb-6">
          <input type="checkbox" className="mt-1 h-4 w-4 text-[#C19B76] focus:ring-[#C19B76] border-gray-300 rounded cursor-pointer" id="agree" />
          <label htmlFor="agree" className="text-xs text-gray-500 cursor-pointer leading-tight">
            By clicking confirm, I agree to the <a href="#" className="text-[#C19B76] hover:underline">Terms of Service</a> and <a href="#" className="text-[#C19B76] hover:underline">Cancellation Policy</a>.
          </label>
        </div>

        <button 
          onClick={onConfirm}
          disabled={loading}
          className="w-full flex justify-center items-center bg-gradient-to-r from-[#C19B76] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#E5C158] text-slate-900 py-4 rounded-lg font-bold transition-all shadow-lg shadow-[#D4AF37]/20 text-lg uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-slate-900"></div>
          ) : (
            'Confirm Booking'
          )}
        </button>

        <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center">
          <Info size={12} className="mr-1" /> You won't be charged yet
        </p>
      </div>
    </div>
  );
};

export default BookingSummary;
