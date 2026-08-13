import React from 'react';
import { Leaf } from 'lucide-react';

const Sustainability = () => {
  return (
    <section className="mt-24 py-20 bg-[url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed relative">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <Leaf size={48} className="text-[#C19B76] mx-auto mb-6" />
        <h2 className="text-3xl md:text-5xl font-serif mb-6">Our Commitment to the Planet</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-10">
          We believe that true luxury should not come at the expense of our environment. Our sustainability initiatives ensure that every aspect of our operations is designed to minimize our ecological footprint while maximizing positive impacts on the local community.
        </p>
        <button className="bg-transparent border-2 border-[#C19B76] hover:bg-[#C19B76] text-white px-8 py-3 rounded-md font-medium transition-colors">
          Learn About Our Initiatives
        </button>
      </div>
    </section>
  );
};

export default Sustainability;
