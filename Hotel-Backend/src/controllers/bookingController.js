import { asyncHandler } from '../utils/asyncHandler.js';
import BookingService from '../services/BookingService.js';
import { successResponse } from '../utils/response.js';

export const createBooking = asyncHandler(async (req, res) => {
  const booking = await BookingService.createBooking(req.user.id, req.body);
  successResponse(res, 201, 'Booking created successfully', { booking });
});

export const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await BookingService.getUserBookings(req.user.id);
  successResponse(res, 200, 'Bookings retrieved successfully', {
    results: bookings.length,
    bookings
  });
});

export const getBooking = asyncHandler(async (req, res) => {
  const booking = await BookingService.getBookingById(req.params.id, req.user.id, req.user.role);
  successResponse(res, 200, 'Booking retrieved successfully', { booking });
});

export const updateBookingStatus = asyncHandler(async (req, res) => {
  const booking = await BookingService.updateBookingStatus(req.params.id, req.body.status);
  successResponse(res, 200, 'Booking status updated', { booking });
});
