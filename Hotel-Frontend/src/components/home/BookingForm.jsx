import React from 'react';
import { MapPin, CalendarDays, User, ChevronDown } from 'lucide-react';

const BookingForm = () => {
  return (
    <div className="absolute -bottom-16 left-0 right-0 z-20 px-4 lg:px-20 max-w-7xl mx-auto w-full">
      <div className="bg-white rounded-xl shadow-2xl p-4 md:p-6 flex flex-col xl:flex-row items-center gap-4 xl:gap-0 justify-between">
        <div className="flex flex-col md:flex-row w-full xl:w-4/5 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
            <MapPin className="text-gray-500 w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Destination</span>
              <span className="text-gray-800 font-medium">Where to?</span>
            </div>
          </div>
          <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer">
            <CalendarDays className="text-gray-500 w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Check-in</span>
              <span className="text-gray-400 font-medium">dd-mm-yyyy</span>
            </div>
          </div>
          <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer">
            <CalendarDays className="text-gray-500 w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Check-out</span>
              <span className="text-gray-400 font-medium">dd-mm-yyyy</span>
            </div>
          </div>
          <div className="flex items-center justify-between flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer rounded-b-lg md:rounded-none">
            <div className="flex items-center space-x-4">
              <User className="text-gray-500 w-6 h-6" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Guests & Rooms</span>
                <span className="text-gray-800 font-medium">2 Guests, 1 Room</span>
              </div>
            </div>
            <ChevronDown className="text-gray-400 w-5 h-5" />
          </div>
        </div>
        <div className="w-full xl:w-auto xl:pl-6">
          <button className="w-full xl:w-auto bg-[#1a1a1a] hover:bg-black text-white px-10 py-4 rounded-lg font-semibold tracking-wide transition-all shadow-md">
            SEARCH
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
