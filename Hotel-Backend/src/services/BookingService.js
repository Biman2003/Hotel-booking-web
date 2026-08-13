import BookingRepository from '../repositories/BookingRepository.js';
import RoomRepository from '../repositories/RoomRepository.js';
import AppError from '../utils/appError.js';

class BookingService {
  async createBooking(userId, bookingData) {
    const { room, checkInDate, checkOutDate } = bookingData;

    // 1. Check if dates are valid
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    if (checkIn >= checkOut) {
      throw new AppError('Check-out date must be after check-in date', 400);
    }

    // 2. Check if room exists
    const roomExists = await RoomRepository.findById(room);
    if (!roomExists) {
      throw new AppError('Room not found', 404);
    }

    // 3. Prevent Double Booking
    const overlappingBookings = await BookingRepository.findOverlappingBookings(room, checkIn, checkOut);
    if (overlappingBookings.length > 0) {
      throw new AppError('Room is not available for the selected dates', 400);
    }

    // 4. Calculate total price (simplified, ideally uses virtuals or exact night diffs)
    const diffTime = Math.abs(checkOut - checkIn);
    const totalNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    bookingData.totalPrice = totalNights * roomExists.pricePerNight;

    // 5. Create Booking
    bookingData.user = userId;
    bookingData.hotel = roomExists.hotel; // Attach hotel from room
    
    return await BookingRepository.create(bookingData);
  }

  async getUserBookings(userId) {
    return await BookingRepository.findUserBookings(userId);
  }

  async getBookingById(bookingId, userId, role) {
    const booking = await BookingRepository.findById(bookingId, 'hotel room user');
    if (!booking) {
      throw new AppError('Booking not found', 404);
    }
    
    // Ensure user can only view their own booking unless they are an admin/manager
    if (booking.user._id.toString() !== userId.toString() && !['Admin', 'Manager'].includes(role)) {
      throw new AppError('You do not have permission to view this booking', 403);
    }
    
    return booking;
  }

  async updateBookingStatus(bookingId, status) {
    const validStatuses = ['Pending', 'Confirmed', 'CheckedIn', 'CheckedOut', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      throw new AppError('Invalid status', 400);
    }

    const booking = await BookingRepository.updateById(bookingId, { status });
    if (!booking) {
      throw new AppError('Booking not found', 404);
    }

    return booking;
  }
}

export default new BookingService();
