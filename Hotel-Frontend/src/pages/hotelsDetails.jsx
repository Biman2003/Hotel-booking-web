import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/common/Navbar';
import { 
  MapPin, Star, Wifi, Coffee, Waves, Dumbbell, 
  Share, Heart, Check, Users, BedDouble, ArrowLeft,
  CalendarDays, Info, ShieldCheck, ChevronDown
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

const HotelDetails = () => {
  const { id } = useParams(); // In a real app, use this to fetch data
  const { formatPrice } = useCurrency();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await api.get(`/hotels/${id}`);
        setHotel(response.data.data.hotel);
      } catch (err) {
        console.error('Failed to fetch hotel details', err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchHotel();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D4AF37]"></div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex justify-center items-center">
        <h2 className="text-2xl text-gray-500">Hotel not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 lg:px-20 mt-28">
        {/* Breadcrumb & Top Actions */}
        <div className="flex justify-between items-center mb-6">
          <Link to="/hotels" className="flex items-center space-x-2 text-gray-500 hover:text-[#C19B76] transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium">Back to Hotels</span>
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

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex items-center text-amber-500">
                  <Star size={16} className="fill-amber-500" />
                  <Star size={16} className="fill-amber-500" />
                  <Star size={16} className="fill-amber-500" />
                  <Star size={16} className="fill-amber-500" />
                  <Star size={16} className="fill-amber-500" />
                </div>
                <span className="text-sm text-gray-500">({hotel.reviews || 0} Reviews)</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-serif text-gray-900 mb-2">{hotel.name}</h1>
              <p className="flex items-center text-gray-500 space-x-1">
                <MapPin size={18} className="text-[#C19B76]" />
                <span>{hotel.location?.city || hotel.location}, {hotel.location?.country}</span>
              </p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <p className="text-sm text-gray-500">Starting from</p>
              <div className="text-3xl font-bold text-gray-900">{formatPrice(hotel.rooms?.[0]?.pricePerNight || 450)}<span className="text-lg font-normal text-gray-500">/night</span></div>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 h-[50vh] md:h-[60vh] rounded-2xl overflow-hidden">
          <div className="md:col-span-3 h-full relative group cursor-pointer">
            <img src={hotel.images?.[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop"} alt="Main" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full">
            <div className="flex-1 relative group cursor-pointer overflow-hidden rounded-r-2xl">
              <img src={hotel.images?.[1] || "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025&auto=format&fit=crop"} alt="Gallery 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex-1 relative group cursor-pointer overflow-hidden rounded-br-2xl">
              <img src={hotel.images?.[2] || "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1780&auto=format&fit=crop"} alt="Gallery 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/50 transition-colors">
                <span className="text-white font-medium">View All Photos</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content & Sidebar */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column - Details */}
          <div className="w-full lg:w-2/3">
            
            {/* About */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-4">About this Hotel</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {hotel.description}
              </p>
            </section>

            {/* Amenities */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-6">Premium Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                {hotel.amenities && hotel.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-gray-700">
                    <span className="text-[#C19B76]"><Wifi size={20} /></span>
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Room Types */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-6">Available Rooms</h2>
              <div className="space-y-6">
                {hotel.rooms && hotel.rooms.map(room => (
                  <div key={room._id} className="flex flex-col md:flex-row bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-full md:w-1/3 h-48 md:h-auto relative">
                      <img src={room.images?.[0] || "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop"} alt={room.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="w-full md:w-2/3 p-6 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-serif text-gray-900 mb-2">{room.title}</h3>
                        <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                          <div className="flex items-center space-x-2">
                            <Users size={16} /> <span>{(room.maxGuests?.adults || 0) + (room.maxGuests?.children || 0)} Guests</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <BedDouble size={16} /> <span>{room.bedType}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold text-gray-400">45 sq.m</span>
                          </div>
                        </div>
                        <ul className="text-sm text-gray-600 space-y-1 mb-4">
                          <li className="flex items-center space-x-2"><Check size={14} className="text-green-500"/> <span>Free Cancellation</span></li>
                          <li className="flex items-center space-x-2"><Check size={14} className="text-green-500"/> <span>Breakfast included</span></li>
                        </ul>
                      </div>
                      <div className="flex items-end justify-between mt-4 border-t border-gray-100 pt-4">
                        <div>
                          <p className="text-2xl font-bold text-gray-900">{formatPrice(room.pricePerNight)}</p>
                          <p className="text-xs text-gray-500">per night, excluding taxes</p>
                        </div>
                        <Link to={`/checkout?roomId=${room._id}`} className="bg-[#1a1a1a] hover:bg-black text-white px-6 py-2.5 rounded-md font-medium transition-colors">
                          Select Room
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Booking Widget */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-32">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-6">
                <div>
                  <span className="text-2xl font-bold text-gray-900">{formatPrice(hotel.rooms?.[0]?.pricePerNight || 450)}</span>
                  <span className="text-gray-500 text-sm"> / night</span>
                </div>
                <div className="flex items-center space-x-1 text-sm font-medium">
                  <Star size={14} className="text-amber-500 fill-amber-500" />
                  <span>{hotel.starRating || 5.0}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-[#C19B76] transition-colors">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Check-in</p>
                    <p className="text-sm font-medium text-gray-900">Add date</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-[#C19B76] transition-colors">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Check-out</p>
                    <p className="text-sm font-medium text-gray-900">Add date</p>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-[#C19B76] transition-colors flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Guests</p>
                    <p className="text-sm font-medium text-gray-900">2 Guests, 1 Room</p>
                  </div>
                  <ChevronDown size={16} className="text-gray-400" />
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#C19B76] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#E5C158] text-slate-900 py-4 rounded-lg font-bold text-lg transition-all transform shadow-lg shadow-[#D4AF37]/20 mb-4">
                Reserve Now
              </button>
              
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mb-6">
                <ShieldCheck size={16} className="text-green-500" />
                <span>You won't be charged yet</span>
              </div>

              <div className="space-y-3 text-sm text-gray-600 border-t border-gray-100 pt-6">
                <div className="flex justify-between">
                  <span className="underline decoration-dotted cursor-pointer hover:text-gray-900">{formatPrice(hotel.rooms?.[0]?.pricePerNight || 450)} x 3 nights</span>
                  <span>{formatPrice((hotel.rooms?.[0]?.pricePerNight || 450) * 3)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline decoration-dotted cursor-pointer hover:text-gray-900">Taxes and fees</span>
                  <span>{formatPrice(142)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-gray-900 pt-4 border-t border-gray-100">
                  <span>Total</span>
                  <span>{formatPrice((hotel.rooms?.[0]?.pricePerNight || 450) * 3 + 142)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default HotelDetails;
