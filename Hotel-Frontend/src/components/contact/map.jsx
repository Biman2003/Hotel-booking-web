import React from 'react';

const Map = () => {
  return (
    <section className="mt-24 w-full h-[500px] relative overflow-hidden bg-gray-200">
      <img 
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
        alt="Map Location" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#C19B76]/20 mix-blend-multiply"></div>
      
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-2xl text-center min-w-[280px]">
        <h3 className="font-serif text-2xl text-gray-900 mb-2">LuxeStay Hotel</h3>
        <p className="text-gray-500 text-sm mb-4">123 Luxury Avenue, Beverly Hills</p>
        <button className="bg-[#1a1a1a] text-white px-6 py-2 rounded font-medium text-sm hover:bg-[#C19B76] transition-colors">
          Get Directions
        </button>
      </div>
    </section>
  );
};

export default Map;
