import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center">
      <div className="absolute inset-0">
        <img 
          src="/images/hero_sunset.png" 
          alt="Luxury Hotel Exterior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="relative z-10 px-4 lg:px-20 max-w-7xl mx-auto w-full mt-16">
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 drop-shadow-lg leading-tight max-w-3xl">
          A Sanctuary of<br />Unrivaled Exploration
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl font-light drop-shadow-md">
          Discover a world where every detail is crafted for your perfect escape. Experience the pinnacle of modern luxury.
        </p>
        
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <Link to="/rooms" className="w-full sm:w-auto bg-[#C19B76] hover:bg-[#a88661] text-white px-8 py-4 rounded-sm font-medium transition-colors tracking-wider uppercase flex items-center justify-center shadow-lg hover:shadow-xl">
            DISCOVER MORE
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
