import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const AuthLayout = ({ children, title, subtitle, imageSrc, imageAlt }) => {
  const defaultImage = "https://images.unsplash.com/photo-1542314831-c6a4d27ce66f?q=80&w=2070&auto=format&fit=crop";

  return (
    <div className="min-h-screen flex font-sans bg-white">
      
      {/* Left Column - Image (Hidden on mobile) */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img 
          src={imageSrc || defaultImage} 
          alt={imageAlt || "Luxury Hotel"} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-between p-12">
          <Link to="/" className="text-white text-2xl font-serif tracking-widest uppercase">
            LUXE<span className="text-[#D4AF37]">.</span>
          </Link>
          <div className="mb-10">
            <h2 className="text-4xl font-serif text-white mb-4">{title}</h2>
            <p className="text-gray-200 text-lg max-w-md">{subtitle}</p>
          </div>
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative">
        
        {/* Mobile Logo & Back */}
        <div className="absolute top-8 left-8 flex items-center justify-between w-[calc(100%-4rem)] lg:hidden">
          <Link to="/" className="text-gray-900 text-xl font-serif tracking-widest uppercase">
            LUXE<span className="text-[#D4AF37]">.</span>
          </Link>
        </div>

        <div className="absolute top-8 right-8 hidden lg:block">
          <Link to="/" className="flex items-center space-x-2 text-gray-500 hover:text-[#C19B76] transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
        </div>

        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
      
    </div>
  );
};

export default AuthLayout;
