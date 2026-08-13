import React from 'react';

const RoomAmenities = ({ amenities = [] }) => {
  if (!amenities || amenities.length === 0) return null;
  
  return (
    <div className="mb-8">
      <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Room Amenities</h4>
      <div className="grid grid-cols-2 gap-y-3">
        {amenities.map((amenity, idx) => (
          <div key={idx} className="flex items-center space-x-2 text-gray-600 text-sm">
            <span className="text-[#C19B76]">
              {amenity.icon ? amenity.icon : null}
            </span>
            <span>{amenity.name || amenity}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomAmenities;
