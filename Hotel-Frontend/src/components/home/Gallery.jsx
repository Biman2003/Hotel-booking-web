import React from 'react';

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522771730841-5a4014902047?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=2057&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1925&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1535827841776-24afc1e255ac?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop"
  ];

  return (
    <section className="py-0">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-[40vh] md:h-[50vh]">
        {images.map((img, i) => (
          <div key={i} className="relative group overflow-hidden w-full h-full">
            <img 
              src={img} 
              alt={`Gallery Image ${i + 1}`} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 font-serif tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                View
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
