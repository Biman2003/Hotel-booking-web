import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import { Compass, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans flex flex-col">
      <Navbar />
      
      {/* Header Background */}
      <div className="h-20 bg-slate-900 w-full mt-16 absolute top-0 left-0 z-0"></div>

      <div className="flex-grow flex items-center justify-center relative z-10 px-4 mt-16">
        <div className="text-center">
          <div className="w-24 h-24 bg-[#C19B76]/10 rounded-full flex items-center justify-center mx-auto mb-8 text-[#C19B76]">
            <Compass size={48} />
          </div>
          <h1 className="text-7xl md:text-9xl font-serif text-gray-900 mb-4 font-bold opacity-10">404</h1>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4 -mt-16 md:-mt-20 relative z-10">Lost in Luxury</h2>
          <p className="text-gray-500 max-w-md mx-auto mb-10 text-lg">
            It seems the page you are looking for has drifted away. Let us guide you back to our exquisite offerings.
          </p>
          <Link to="/" className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-[#C19B76] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#E5C158] text-slate-900 px-8 py-3.5 rounded-lg font-bold transition-all shadow-lg shadow-[#D4AF37]/20">
            <ArrowLeft size={18} />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
