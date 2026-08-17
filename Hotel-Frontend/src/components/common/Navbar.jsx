import React, { useState, useEffect } from 'react';
import {
  MapPin, Phone, Mail, ChevronDown,
  Facebook, Instagram, Twitter,
  Home, Building2, Bed, Gift, Users, PhoneCall,
  User, CalendarDays, Crown, Menu, X,
  Heart, Settings, LogOut
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { currentUser, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const getTextColor = (path) => {
    if (isActive(path)) {
      return isScrolled || isMobileMenuOpen ? 'text-[#C19B76]' : 'text-white';
    }
    return isScrolled || isMobileMenuOpen ? 'text-slate-800 hover:text-[#C19B76]' : 'text-gray-200 hover:text-white';
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${isScrolled || isMobileMenuOpen ? 'bg-white/95 backdrop-blur-md shadow-md shadow-black/5' : 'bg-transparent backdrop-blur-sm'}`}>

      {/* Main Navbar */}
      <div className="flex justify-between items-center px-4 lg:px-8 py-2 md:py-3 relative z-50">

        {/* Logo */}
        <div
          className="flex items-center cursor-pointer group pr-4 md:pr-8"
          onClick={() => window.location.href = '/'}
        >
          <img
            src="/images/Logo.png"
            alt="KEYR Logo"
            className="h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-105 mr-2 md:mr-3"
            style={{
              filter: isScrolled || isMobileMenuOpen
                ? 'brightness(0) contrast(1.2)'
                : 'brightness(1.5) contrast(1.1) drop-shadow(0px 2px 4px rgba(0,0,0,0.5))'
            }}
          />
          <div className="flex flex-col items-start">
            <span className={`font-bold text-2xl md:text-3xl tracking-wider leading-none ${isScrolled || isMobileMenuOpen ? 'text-[#001f82]' : 'text-white drop-shadow-md'}`}>
              K E Y R
            </span>
            <span className={`text-[9px] md:text-[10px] font-medium tracking-[0.1em] md:tracking-[0.15em] uppercase mt-1 ${isScrolled || isMobileMenuOpen ? 'text-[#0073e6]' : 'text-gray-200 drop-shadow-md'}`}>
              Keep Exploring Your Retreats
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center space-x-8">
          <Link to="/" className="flex flex-col items-center group relative cursor-pointer">
            <span className={`font-medium transition-colors pb-1 ${getTextColor('/')}`}>Home</span>
            {isActive('/') && <div className="h-[2px] w-full bg-[#C19B76]"></div>}
          </Link>

          <Link to="/hotels" className="flex flex-col items-center group relative cursor-pointer">
            <span className={`font-medium transition-colors pb-1 ${getTextColor('/hotels')}`}>Hotels</span>
            {isActive('/hotels') && <div className="h-[2px] w-full bg-[#C19B76]"></div>}
          </Link>

          <Link to="/rooms" className="flex flex-col items-center group relative cursor-pointer">
            <span className={`font-medium transition-colors pb-1 ${getTextColor('/rooms')}`}>Rooms</span>
            {isActive('/rooms') && <div className="h-[2px] w-full bg-[#C19B76]"></div>}
          </Link>

          <Link to="/offers" className="flex flex-col items-center group relative cursor-pointer">
            <span className={`font-medium transition-colors pb-1 ${getTextColor('/offers')}`}>Offers</span>
            {isActive('/offers') && <div className="h-[2px] w-full bg-[#C19B76]"></div>}
          </Link>

          <Link to="/about" className="flex flex-col items-center group relative cursor-pointer">
            <span className={`font-medium transition-colors pb-1 ${getTextColor('/about')}`}>About Us</span>
            {isActive('/about') && <div className="h-[2px] w-full bg-[#C19B76]"></div>}
          </Link>

          <Link to="/contact" className="flex flex-col items-center group relative cursor-pointer">
            <span className={`font-medium transition-colors pb-1 ${getTextColor('/contact')}`}>Contact</span>
            {isActive('/contact') && <div className="h-[2px] w-full bg-[#C19B76]"></div>}
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden xl:flex items-center space-x-6">
          {currentUser ? (
            <div className={`flex items-center space-x-3 border-r pr-4 ${isScrolled || isMobileMenuOpen ? 'border-slate-300' : 'border-white/20'}`}>
              <Link to="/account" className={`flex items-center space-x-2 font-medium text-sm transition-colors ${isScrolled || isMobileMenuOpen ? 'text-slate-800 hover:text-[#D4AF37]' : 'text-white hover:text-[#D4AF37]'}`}>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19B76] text-white flex items-center justify-center text-sm font-serif font-bold uppercase shadow-inner">
                  {currentUser.firstName ? currentUser.firstName.charAt(0) : <User size={16} />}
                </div>
                <span>Hi, {currentUser.firstName || 'Guest'}</span>
              </Link>
            </div>
          ) : (
            <Link to="/login" className={`font-medium transition-colors ${isScrolled || isMobileMenuOpen ? 'text-slate-800 hover:text-[#D4AF37]' : 'text-gray-200 hover:text-[#D4AF37]'}`}>
              Sign In
            </Link>
          )}

          <Link to="/checkout" className="flex items-center space-x-2 bg-[#C19B76] hover:bg-[#a88562] text-white px-6 py-2 md:py-2.5 rounded-sm font-semibold transition-all shadow-lg">
            <span className="tracking-wide text-sm">BOOKING NOW</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="xl:hidden flex items-center">
          <button
            className={`p-2 focus:outline-none transition-colors ${isScrolled || isMobileMenuOpen ? 'text-slate-800 hover:text-[#D4AF37]' : 'text-white hover:text-[#D4AF37]'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`xl:hidden absolute top-full left-0 w-full transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-[600px] opacity-100 shadow-xl shadow-black/10' : 'max-h-0 opacity-0'} bg-white border-t border-slate-200`}
      >
        <div className="flex flex-col px-6 py-4 space-y-4">
          <Link to="/" className="flex items-center space-x-3 text-slate-800 border-b border-slate-100 pb-3">
            <Home size={18} className={isActive('/') ? 'text-[#D4AF37]' : 'text-slate-500'} />
            <span className="font-medium">Home</span>
          </Link>

          <Link to="/hotels" className="flex flex-col border-b border-slate-100 pb-3">
            <div className="flex items-center justify-between text-slate-800">
              <div className="flex items-center space-x-3">
                <Building2 size={18} className="text-[#D4AF37]" />
                <span className="font-medium">Hotels</span>
              </div>
              <ChevronDown size={16} />
            </div>
          </Link>

          <Link to="/rooms" className="flex items-center justify-between text-slate-800 border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-3">
              <Bed size={18} className="text-[#D4AF37]" />
              <span className="font-medium">Rooms</span>
            </div>
          </Link>

          {currentUser && (
            <Link to="/account" className="flex items-center justify-between text-slate-800 border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19B76] text-white flex items-center justify-center text-xs font-serif font-bold uppercase shadow-inner">
                  {currentUser.firstName ? currentUser.firstName.charAt(0) : <User size={12} />}
                </div>
                <span className="font-medium">My Account</span>
              </div>
              <button onClick={(e) => { e.preventDefault(); logout(); }} className="text-red-500 hover:text-red-600 text-sm font-medium">Logout</button>
            </Link>
          )}

          <Link to="/offers" className="flex items-center space-x-3 text-slate-800 border-b border-slate-100 pb-3">
            <Gift size={18} className="text-[#D4AF37]" />
            <span className="font-medium">Offers</span>
          </Link>

          <Link to="/about" className="flex items-center space-x-3 text-slate-800 border-b border-slate-100 pb-3">
            <Users size={18} className="text-[#D4AF37]" />
            <span className="font-medium">About</span>
          </Link>

          <Link to="/contact" className="flex items-center space-x-3 text-slate-800 border-b border-slate-100 pb-3">
            <PhoneCall size={18} className="text-[#D4AF37]" />
            <span className="font-medium">Contact</span>
          </Link>

          <div className="flex flex-col pt-2 pb-4 space-y-4">
            {!currentUser && (
              <Link to="/login" className="flex items-center space-x-3 text-slate-800 hover:text-[#D4AF37]">
                <User size={18} className="text-[#D4AF37]" />
                <span className="font-medium">Sign In</span>
              </Link>
            )}

            <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-[#C19B76] to-[#D4AF37] text-white px-6 py-3 rounded-sm font-semibold w-full mt-2">
              <CalendarDays size={18} />
              <span>BOOK NOW</span>
            </button>
          </div>

          {/* Mobile Contact Info */}
          <div className="flex flex-col pt-4 mt-2 border-t border-slate-200 text-slate-500 text-sm space-y-3">
            <div className="flex items-center space-x-3">
              <Phone size={14} className="text-[#D4AF37]" />
              <span>[Phone Number]</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail size={14} className="text-[#D4AF37]" />
              <span>[Email Address]</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
