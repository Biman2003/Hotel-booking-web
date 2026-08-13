import React from 'react';
import { MapPin, CalendarDays, User, ChevronDown, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HotelSearch = () => {
  return (
    <div className="relative mb-24">
      <section className="relative h-[45vh] w-full flex flex-col justify-center bg-black">
        <div className="absolute inset-0">
          <img 
            src="/images/hero_sunset.png" 
            alt="Luxury Hotel Exterior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
        </div>
        <div className="relative z-10 px-4 lg:px-20 max-w-7xl mx-auto w-full mt-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4 drop-shadow-lg">
            Our Hotels
          </h1>
          <div className="flex items-center text-sm text-gray-300 space-x-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Hotels</span>
          </div>
        </div>
      </section>

      {/* Overlapping Search Bar */}
      <div className="absolute -bottom-12 left-0 right-0 z-20 px-4 lg:px-20 max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-lg shadow-xl p-4 md:p-6 flex flex-col xl:flex-row items-center gap-4 xl:gap-0 justify-between">
          <div className="flex flex-col md:flex-row w-full xl:w-4/5 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
              <MapPin className="text-gray-500 w-5 h-5" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Destination</span>
                <span className="text-gray-400 font-medium text-sm">Where are you going?</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer">
              <CalendarDays className="text-gray-500 w-5 h-5" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Check-in</span>
                <span className="text-gray-400 font-medium text-sm">dd-mm-yyyy</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer">
              <CalendarDays className="text-gray-500 w-5 h-5" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Check-out</span>
                <span className="text-gray-400 font-medium text-sm">dd-mm-yyyy</span>
              </div>
            </div>
            <div className="flex items-center justify-between flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer rounded-b-lg md:rounded-none">
              <div className="flex items-center space-x-4">
                <User className="text-gray-500 w-5 h-5" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Guests & Rooms</span>
                  <span className="text-gray-800 font-medium text-sm">2 Guests, 1 Room</span>
                </div>
              </div>
              <ChevronDown className="text-gray-400 w-4 h-4" />
            </div>
          </div>
          <div className="w-full xl:w-auto xl:pl-6">
            <button className="w-full xl:w-auto bg-[#1a1a1a] hover:bg-black text-white px-8 py-3 rounded text-sm font-semibold tracking-wide transition-all shadow-md">
              SEARCH HOTELS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelSearch;
