import React from 'react';

const RoomGallery = ({ images = [] }) => {
  const galleryImages = images.length > 0 ? images : [
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop"
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      {galleryImages.slice(0, 4).map((img, idx) => (
        <div key={idx} className="aspect-square overflow-hidden cursor-pointer group rounded-lg">
          <img 
            src={img} 
            alt={`Room view ${idx + 1}`} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
      ))}
    </div>
  );
};

export default RoomGallery;
