import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Tag, ArrowRight } from 'lucide-react';

const OfferCard = ({ offer }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={offer.image} 
          alt={offer.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/* Discount Badge */}
        <div className="absolute top-4 left-4 bg-[#C19B76] text-white px-4 py-1.5 rounded-full font-bold text-sm shadow-md flex items-center space-x-2">
          <Tag size={14} />
          <span>{offer.discount}</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-serif text-gray-900 mb-2 group-hover:text-[#C19B76] transition-colors">{offer.title}</h3>
        <p className="text-sm font-medium text-[#C19B76] mb-4 uppercase tracking-wider">{offer.subtitle}</p>
        <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
          {offer.description}
        </p>
        
        <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Clock size={16} className="text-gray-400" />
            <span>Valid until: <strong className="text-gray-700">{offer.validUntil}</strong></span>
          </div>
          <Link to={`/offers/${offer.id}`} className="flex items-center space-x-2 text-gray-900 hover:text-[#C19B76] font-semibold transition-colors group/link">
            <span>View Offer</span>
            <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
