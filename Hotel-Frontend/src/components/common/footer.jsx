import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Crown } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <div className="flex items-center cursor-pointer group mb-6">
            <img src="/images/Logo.png" alt="KEYR Logo" className="h-12 w-auto object-contain mr-3" />
            <div className="flex flex-col items-start">
              <h1 className="text-3xl font-bold text-white tracking-wider leading-none">
                K E Y R
              </h1>
              <span className="text-gray-300 text-[10px] tracking-[0.15em] font-medium uppercase mt-1">
                Keep Exploring Your Retreats
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-6">
            Experience the pinnacle of luxury and elegance. A sanctuary where every detail is crafted for your perfect escape.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white transition-colors">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-serif text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">About Us</Link></li>
            <li><Link to="/hotels" className="hover:text-[#D4AF37] transition-colors">Our Hotels</Link></li>
            <li><Link to="/rooms" className="hover:text-[#D4AF37] transition-colors">Rooms & Suites</Link></li>
            <li><Link to="/offers" className="hover:text-[#D4AF37] transition-colors">Special Offers</Link></li>
            <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-serif text-lg mb-6">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <MapPin size={20} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <span>location</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={20} className="text-[#D4AF37] flex-shrink-0" />
              <span>phone number</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={20} className="text-[#D4AF37] flex-shrink-0" />
              <span>email id</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-16 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} KEYR Hotels & Retreats. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
