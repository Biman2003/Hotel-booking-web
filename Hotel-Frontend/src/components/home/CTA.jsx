import React from 'react';
import { CalendarDays } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-24 px-4 relative flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1542314831-c6a4d27ce66f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
      <div className="relative z-10 text-center max-w-3xl mx-auto text-white">
        <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">Ready for an Unforgettable Experience?</h2>
        <p className="text-lg text-gray-300 mb-10">Book your stay today and discover the true meaning of luxury and relaxation.</p>
        <button className="bg-gradient-to-r from-[#C19B76] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#E5C158] text-slate-900 px-10 py-4 rounded-sm font-bold tracking-widest uppercase transition-all transform hover:scale-105 shadow-xl shadow-[#D4AF37]/30 flex items-center mx-auto space-x-3">
          <CalendarDays size={20} />
          <span>Book Your Stay</span>
        </button>
      </div>
    </section>
  );
};

export default CTA;
