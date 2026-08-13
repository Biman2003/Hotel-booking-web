import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/common/Navbar';
import { 
  Share, Heart, ArrowLeft, Maximize, Eye, BedDouble, 
  Users, Wifi, Tv, Bath, Coffee, Wind, ShieldCheck, 
  ChevronDown, Check, Clock, Info
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

const RoomDetails = () => {
  const { id } = useParams();
  const { formatPrice } = useCurrency();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await api.get(`/rooms/${id}`);
        setRoom(response.data.data.room);
      } catch (err) {
        console.error('Failed to fetch room details', err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchRoom();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4AF37]"></div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex justify-center items-center">
        <h2 className="text-2xl text-gray-500">Room not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 lg:px-20 mt-28">
        {/* Breadcrumb & Actions */}
        <div className="flex justify-between items-center mb-8">
          <Link to="/rooms" className="flex items-center space-x-2 text-gray-500 hover:text-[#C19B76] transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium">Back to Rooms</span>
          </Link>
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 text-gray-700 hover:text-[#C19B76] transition-colors font-medium text-sm">
              <Share size={16} />
              <span>Share</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-700 hover:text-red-500 transition-colors font-medium text-sm">
              <Heart size={16} />
              <span>Save</span>
            </button>
          </div>
        </div>

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-serif text-gray-900 mb-3">{room.title || room.name}</h1>
          <p className="text-lg text-gray-500">{room.subtitle || 'A spacious sanctuary.'}</p>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 h-[50vh] md:h-[65vh] rounded-2xl overflow-hidden">
          <div className="h-full relative group cursor-pointer">
            <img src={room.images?.[0] || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"} alt="Room Main" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
          </div>
          <div className="flex flex-col gap-4 h-full">
            <div className="flex-1 relative group cursor-pointer overflow-hidden rounded-tr-2xl">
              <img src={room.images?.[1] || "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop"} alt="Room Detail 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex-1 relative group cursor-pointer overflow-hidden rounded-br-2xl">
              <img src={room.images?.[2] || "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop"} alt="Room Detail 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/50 transition-colors">
                <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">View All Photos</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column - Details */}
          <div className="w-full lg:w-2/3">
            
            {/* Quick Specs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 py-6 border-y border-gray-200">
              <div className="flex items-center space-x-3 text-gray-700">
                <div className="bg-[#C19B76]/10 p-2.5 rounded-full"><Maximize size={20} className="text-[#C19B76]"/></div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Size</p>
                  <p className="font-semibold text-sm">{room.size || "75 sq.m"}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <div className="bg-[#C19B76]/10 p-2.5 rounded-full"><Eye size={20} className="text-[#C19B76]"/></div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">View</p>
                  <p className="font-semibold text-sm">{room.view || "Ocean View"}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <div className="bg-[#C19B76]/10 p-2.5 rounded-full"><BedDouble size={20} className="text-[#C19B76]"/></div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Bed</p>
                  <p className="font-semibold text-sm">{room.bedType || room.bed}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <div className="bg-[#C19B76]/10 p-2.5 rounded-full"><Users size={20} className="text-[#C19B76]"/></div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Guests</p>
                  <p className="font-semibold text-sm">Up to {(room.maxGuests?.adults || 0) + (room.maxGuests?.children || 0) || room.guests}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-6">Room Overview</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {room.description}
              </p>
            </section>

            {/* Amenities Grid */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-6">Room Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4">
                {room.amenities && room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-gray-700">
                    <span className="text-[#C19B76] bg-[#C19B76]/5 p-2 rounded-lg"><Check size={20} /></span>
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Policies */}
            <section className="mb-12 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-serif text-gray-900 mb-6 flex items-center"><Info size={20} className="mr-2 text-[#C19B76]"/> Policies & Info</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Check-in / Check-out</h4>
                  <ul className="text-gray-600 space-y-2 text-sm">
                    <li>Check-in time: 3:00 PM</li>
                    <li>Check-out time: 11:00 AM</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Cancellation</h4>
                  <p className="text-gray-600 text-sm">
                    Free cancellation up to 48 hours before arrival. For cancellations within 48 hours, a one-night fee will be charged.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Booking Widget */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200/50 border border-gray-100 p-6 sticky top-32">
              <div className="flex justify-between items-end border-b border-gray-100 pb-6 mb-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Price</p>
                  <div className="flex items-end">
                    <span className="text-3xl font-bold text-gray-900">{formatPrice(room.pricePerNight || room.price)}</span>
                    <span className="text-gray-500 font-medium mb-1 ml-1"> / night</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-[#C19B76] focus-within:border-[#C19B76] transition-colors">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Check-in</p>
                    <p className="text-sm font-medium text-gray-900">Add date</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-[#C19B76] focus-within:border-[#C19B76] transition-colors">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Check-out</p>
                    <p className="text-sm font-medium text-gray-900">Add date</p>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-[#C19B76] transition-colors flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Guests</p>
                    <p className="text-sm font-medium text-gray-900">2 Adults, 0 Children</p>
                  </div>
                  <ChevronDown size={16} className="text-gray-400" />
                </div>
              </div>

              <Link to={`/checkout?roomId=${room._id || room.id}`} className="w-full bg-[#1a1a1a] hover:bg-black text-white py-4 rounded-lg font-bold text-lg transition-all shadow-lg shadow-black/10 mb-4 text-center block">
                Reserve Room
              </Link>
              
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mb-6">
                <ShieldCheck size={16} className="text-green-500" />
                <span>Secure Booking - No hidden fees</span>
              </div>

              <div className="space-y-3 text-sm text-gray-600 border-t border-gray-100 pt-6">
                <div className="flex justify-between">
                  <span>{formatPrice(room.pricePerNight || room.price)} x 1 night</span>
                  <span>{formatPrice(room.pricePerNight || room.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes and fees</span>
                  <span>{formatPrice(65)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-gray-900 pt-4 border-t border-gray-100">
                  <span>Total</span>
                  <span>{formatPrice((room.pricePerNight || room.price) + 65)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default RoomDetails;
