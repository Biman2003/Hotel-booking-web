import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const ContactInfo = () => {
  return (
    <div className="w-full">
      <h2 className="text-3xl font-serif text-gray-900 mb-8">Get in Touch</h2>
      <p className="text-gray-600 mb-10 leading-relaxed">
        Whether you're planning a stay, organizing an event, or simply have a question, our dedicated team is at your service 24 hours a day.
      </p>

      <div className="space-y-8">
        {/* Address */}
        <div className="flex items-start space-x-4">
          <div className="bg-[#C19B76]/10 p-3 rounded-full mt-1">
            <MapPin size={24} className="text-[#C19B76]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Our Location</h4>
            <p className="text-gray-600">123 Luxury Avenue,<br/>Beverly Hills, CA 90210,<br/>United States</p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start space-x-4">
          <div className="bg-[#C19B76]/10 p-3 rounded-full mt-1">
            <Phone size={24} className="text-[#C19B76]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Reservations & Inquiries</h4>
            <p className="text-gray-600">+1 (800) 123-4567<br/>+1 (310) 987-6543</p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start space-x-4">
          <div className="bg-[#C19B76]/10 p-3 rounded-full mt-1">
            <Mail size={24} className="text-[#C19B76]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Email Us</h4>
            <p className="text-gray-600">reservations@luxuryhotel.com<br/>concierge@luxuryhotel.com</p>
          </div>
        </div>

        {/* Hours */}
        <div className="flex items-start space-x-4">
          <div className="bg-[#C19B76]/10 p-3 rounded-full mt-1">
            <Clock size={24} className="text-[#C19B76]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Reception Hours</h4>
            <p className="text-gray-600">Open 24/7 for your convenience</p>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Follow Us</h4>
        <div className="flex space-x-4">
          <a href="#" className="bg-gray-100 p-3 rounded-full text-gray-600 hover:bg-[#C19B76] hover:text-white transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" className="bg-gray-100 p-3 rounded-full text-gray-600 hover:bg-[#C19B76] hover:text-white transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" className="bg-gray-100 p-3 rounded-full text-gray-600 hover:bg-[#C19B76] hover:text-white transition-colors">
            <Twitter size={20} />
          </a>
          <a href="#" className="bg-gray-100 p-3 rounded-full text-gray-600 hover:bg-[#C19B76] hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
