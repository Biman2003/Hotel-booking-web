import React from 'react';
import { Sparkles, HeartHandshake, Leaf } from 'lucide-react';

const Mission = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-20 mt-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Our Philosophy</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">The pillars that guide our commitment to creating extraordinary experiences.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="w-16 h-16 mx-auto bg-[#FDFBF7] rounded-full flex items-center justify-center mb-6 border border-[#C19B76]/20">
            <Sparkles className="text-[#C19B76]" size={28} />
          </div>
          <h3 className="text-xl font-serif text-gray-900 mb-3">Uncompromising Quality</h3>
          <p className="text-gray-600 leading-relaxed">From 1000-thread-count linens to locally sourced ingredients, we never settle for anything less than exceptional.</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="w-16 h-16 mx-auto bg-[#FDFBF7] rounded-full flex items-center justify-center mb-6 border border-[#C19B76]/20">
            <HeartHandshake className="text-[#C19B76]" size={28} />
          </div>
          <h3 className="text-xl font-serif text-gray-900 mb-3">Intuitive Service</h3>
          <p className="text-gray-600 leading-relaxed">Our staff anticipates your needs before you even realize them, ensuring a seamless and personalized stay.</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="w-16 h-16 mx-auto bg-[#FDFBF7] rounded-full flex items-center justify-center mb-6 border border-[#C19B76]/20">
            <Leaf className="text-[#C19B76]" size={28} />
          </div>
          <h3 className="text-xl font-serif text-gray-900 mb-3">Sustainable Luxury</h3>
          <p className="text-gray-600 leading-relaxed">We are committed to preserving our beautiful surroundings through eco-friendly practices and community support.</p>
        </div>
      </div>
    </section>
  );
};

export default Mission;
