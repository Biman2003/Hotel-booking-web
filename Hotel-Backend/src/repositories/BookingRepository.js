import BaseRepository from './BaseRepository.js';
import Booking from '../models/Booking.js';

class BookingRepository extends BaseRepository {
  constructor() {
    super(Booking);
  }

  async findOverlappingBookings(roomId, checkIn, checkOut) {
    return await this.model.find({
      room: roomId,
      status: { $ne: 'Cancelled' },
      $or: [
        { checkInDate: { $lt: checkOut }, checkOutDate: { $gt: checkIn } }
      ]
    });
  }

  async findUserBookings(userId) {
    return await this.model.find({ user: userId })
      .populate({ path: 'hotel', select: 'name location images' })
      .populate({ path: 'room', select: 'title category pricePerNight' })
      .sort('-createdAt');
  }
}

export default new BookingRepository();
