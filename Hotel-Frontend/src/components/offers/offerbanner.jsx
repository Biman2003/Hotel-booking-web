import React from 'react';

const OfferBanner = () => {
  return (
    <section className="relative h-[40vh] w-full flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2049&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat before:content-[''] before:absolute before:inset-0 before:bg-black/40">
      <div className="relative z-10 text-center px-4 mt-16">
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4 drop-shadow-lg">
          Exclusive Offers
        </h1>
        <p className="text-lg text-gray-200 max-w-2xl mx-auto drop-shadow-md">
          Elevate your stay with our curated packages and seasonal promotions.
        </p>
      </div>
    </section>
  );
};

export default OfferBanner;
