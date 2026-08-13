import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sophia Anderson",
      location: "New York, USA",
      rating: 5,
      text: "Our stay was absolutely magnificent. From the breathtaking ocean views to the impeccable room service, every detail was carefully curated for perfection. Truly a 5-star experience."
    },
    {
      name: "David Chen",
      location: "London, UK",
      rating: 5,
      text: "The architectural design and the serene ambiance make this hotel a hidden gem. The spa facilities are world-class, offering the ultimate relaxation getaway."
    },
    {
      name: "Isabella Martinez",
      location: "Madrid, Spain",
      rating: 5,
      text: "Exceeded all our expectations. The concierge went above and beyond to arrange our private tours. The culinary experience at their flagship restaurant was unforgettable."
    }
  ];

  return (
    <section className="py-24 bg-[#1a1a1a] px-4 lg:px-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 opacity-5">
        <Quote size={400} className="text-white" />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-[#C19B76] tracking-[0.2em] font-bold text-sm uppercase mb-4">Guest Experiences</p>
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">What Our Guests Say</h2>
          <div className="w-24 h-1 bg-[#C19B76] mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
              <div className="flex text-[#C19B76] mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-8 leading-relaxed font-light">"{t.text}"</p>
              <div>
                <h4 className="text-white font-serif text-lg">{t.name}</h4>
                <p className="text-gray-500 text-sm">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
