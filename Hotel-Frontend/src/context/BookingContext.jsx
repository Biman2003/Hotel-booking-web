import React, { createContext, useState, useContext } from 'react';

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookingDetails, setBookingDetails] = useState({
    hotelId: null,
    roomId: null,
    checkIn: null,
    checkOut: null,
    guests: { adults: 2, children: 0 },
    totalPrice: 0
  });

  const updateBooking = (details) => {
    setBookingDetails(prev => ({ ...prev, ...details }));
  };

  const resetBooking = () => {
    setBookingDetails({
      hotelId: null,
      roomId: null,
      checkIn: null,
      checkOut: null,
      guests: { adults: 2, children: 0 },
      totalPrice: 0
    });
  };

  const value = {
    bookingDetails,
    updateBooking,
    resetBooking
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
