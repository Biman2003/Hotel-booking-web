import React, { useState } from 'react';
import { MapPin, CalendarDays, User, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BookingForm = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [showGuestMenu, setShowGuestMenu] = useState(false);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (destination) params.append('destination', destination);
    if (checkIn) params.append('checkIn', checkIn);
    if (checkOut) params.append('checkOut', checkOut);
    params.append('adults', adults);
    params.append('children', children);
    params.append('rooms', rooms);
    
    navigate(`/rooms?${params.toString()}`);
  };

  return (
    <div className="absolute -bottom-16 left-0 right-0 z-20 px-4 lg:px-20 max-w-7xl mx-auto w-full">
      <div className="bg-white rounded-xl shadow-2xl p-4 md:p-6 flex flex-col xl:flex-row items-center gap-4 xl:gap-0 justify-between">
        <div className="flex flex-col md:flex-row w-full xl:w-4/5 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          
          {/* Destination */}
          <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
            <MapPin className="text-gray-500 w-6 h-6 flex-shrink-0" />
            <div className="flex flex-col w-full">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Destination</span>
              <input 
                type="text" 
                placeholder="Where to?" 
                className="text-gray-800 font-medium bg-transparent border-none outline-none p-0 focus:ring-0 w-full placeholder-gray-400"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
          </div>

          {/* Check-in */}
          <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer relative">
            <CalendarDays className="text-gray-500 w-6 h-6 flex-shrink-0" />
            <div className="flex flex-col w-full">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Check-in</span>
              <input 
                type="date" 
                className="text-gray-800 font-medium bg-transparent border-none outline-none p-0 focus:ring-0 w-full text-sm cursor-pointer"
                value={checkIn}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="flex items-center space-x-4 flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer relative">
            <CalendarDays className="text-gray-500 w-6 h-6 flex-shrink-0" />
            <div className="flex flex-col w-full">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Check-out</span>
              <input 
                type="date" 
                className="text-gray-800 font-medium bg-transparent border-none outline-none p-0 focus:ring-0 w-full text-sm cursor-pointer"
                value={checkOut}
                min={checkIn || new Date().toISOString().split('T')[0]}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          {/* Guests & Rooms */}
          <div className="relative flex items-center justify-between flex-1 p-3 md:p-4 hover:bg-gray-50 transition-colors cursor-pointer rounded-b-lg md:rounded-none" onClick={() => setShowGuestMenu(!showGuestMenu)}>
            <div className="flex items-center space-x-4">
              <User className="text-gray-500 w-6 h-6 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Guests & Rooms</span>
                <span className="text-gray-800 font-medium">{adults + children} Guests, {rooms} Room{rooms > 1 ? 's' : ''}</span>
              </div>
            </div>
            <ChevronDown className="text-gray-400 w-5 h-5 flex-shrink-0" />
            
            {showGuestMenu && (
              <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 p-5 z-50 min-w-[280px]" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-800">Adults</span>
                    <span className="text-[10px] text-gray-500">18+ years</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button onClick={() => setAdults(Math.max(1, adults - 1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-colors">-</button>
                    <span className="w-4 text-center font-medium">{adults}</span>
                    <button onClick={() => setAdults(adults + 1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-colors">+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-800">Children</span>
                    <span className="text-[10px] text-gray-500">Under 18</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button onClick={() => setChildren(Math.max(0, children - 1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-colors">-</button>
                    <span className="w-4 text-center font-medium">{children}</span>
                    <button onClick={() => setChildren(children + 1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-colors">+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-800">Rooms</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button onClick={() => setRooms(Math.max(1, rooms - 1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-colors">-</button>
                    <span className="w-4 text-center font-medium">{rooms}</span>
                    <button onClick={() => setRooms(rooms + 1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-colors">+</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="w-full xl:w-auto xl:pl-6">
          <button 
            onClick={handleSearch}
            className="w-full xl:w-auto bg-[#1a1a1a] hover:bg-black text-white px-10 py-4 rounded-lg font-semibold tracking-wide transition-all shadow-md"
          >
            SEARCH
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
