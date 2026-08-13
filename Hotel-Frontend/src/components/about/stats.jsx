import React from 'react';

const Stats = () => {
  return (
    <section className="bg-white border-y border-gray-100 mt-24 py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center flex-wrap">
          <div className="p-4">
            <p className="text-4xl md:text-5xl font-serif text-[#C19B76] mb-2">25+</p>
            <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">Years of Heritage</p>
          </div>
          <div className="p-4">
            <p className="text-4xl md:text-5xl font-serif text-[#C19B76] mb-2">120</p>
            <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">Luxury Suites</p>
          </div>
          <div className="p-4">
            <p className="text-4xl md:text-5xl font-serif text-[#C19B76] mb-2">4</p>
            <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">Michelin Stars</p>
          </div>
          <div className="p-4">
            <p className="text-4xl md:text-5xl font-serif text-[#C19B76] mb-2">50k+</p>
            <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">Happy Guests</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
