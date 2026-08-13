import React, { createContext, useState, useContext } from 'react';

const HotelContext = createContext();

export const useHotels = () => useContext(HotelContext);

export const HotelProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState({
    location: '',
    dates: null,
    guests: 1
  });
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    amenities: [],
    rating: 0
  });

  const updateSearchQuery = (query) => {
    setSearchQuery(prev => ({ ...prev, ...query }));
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const value = {
    searchQuery,
    updateSearchQuery,
    filters,
    updateFilters
  };

  return (
    <HotelContext.Provider value={value}>
      {children}
    </HotelContext.Provider>
  );
};
