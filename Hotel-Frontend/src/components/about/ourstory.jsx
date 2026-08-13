import React from 'react';

const OurStory = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-20 mt-20">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6 leading-tight">
            Where timeless elegance meets modern sophistication.
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-6">
            Founded on a vision to create a sanctuary of unrivaled luxury, our hotel has been a beacon of hospitality for over two decades. We believe that true luxury is not just about opulent surroundings, but about how a place makes you feel. 
          </p>
          <p className="text-gray-600 leading-relaxed text-lg mb-8">
            Every detail, from the architecture to the personalized service, is meticulously crafted to ensure our guests experience a sense of belonging and profound relaxation. Our commitment to excellence is reflected in every smile, every dish, and every perfectly fluffed pillow.
          </p>
          <div className="flex items-center space-x-4">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" alt="General Manager" className="w-16 h-16 rounded-full object-cover border-2 border-[#C19B76]" />
            <div>
              <p className="font-bold text-gray-900">Alexander Wright</p>
              <p className="text-sm text-[#C19B76]">General Manager</p>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025&auto=format&fit=crop" alt="Hotel Interior" className="w-full h-64 object-cover rounded-xl mt-8" />
          <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1780&auto=format&fit=crop" alt="Hotel Pool" className="w-full h-64 object-cover rounded-xl" />
        </div>
      </div>
    </section>
  );
};

export default OurStory;
