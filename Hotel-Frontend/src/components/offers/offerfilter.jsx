import React from 'react';

const OfferFilter = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
      <div className="flex items-center space-x-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
        <button className="px-6 py-2 rounded-full bg-[#1a1a1a] text-white font-medium whitespace-nowrap">All Offers</button>
        <button className="px-6 py-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium border border-gray-200 transition-colors whitespace-nowrap">Rooms & Suites</button>
        <button className="px-6 py-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium border border-gray-200 transition-colors whitespace-nowrap">Dining</button>
        <button className="px-6 py-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium border border-gray-200 transition-colors whitespace-nowrap">Spa & Wellness</button>
      </div>
      <div className="w-full md:w-auto">
        <select className="w-full md:w-48 border border-gray-200 text-gray-700 py-2 px-4 rounded-md bg-white focus:outline-none focus:border-[#C19B76]">
          <option>Sort by: Featured</option>
          <option>Sort by: Newest</option>
          <option>Sort by: Ending Soon</option>
        </select>
      </div>
    </div>
  );
};

export default OfferFilter;
