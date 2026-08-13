import BaseRepository from './BaseRepository.js';
import Room from '../models/Room.js';

class RoomRepository extends BaseRepository {
  constructor() {
    super(Room);
  }

  async findRoomsByHotel(hotelId) {
    return await this.model.find({ hotel: hotelId, isAvailable: true });
  }

  // Find available rooms based on dates - this would involve complex queries joining with Bookings
  // For now, we return all rooms for a hotel that are marked isAvailable
  async checkAvailability(hotelId, guests) {
    return await this.model.find({ 
      hotel: hotelId, 
      isAvailable: true,
      'maxGuests.adults': { $gte: guests.adults || 1 }
    });
  }
}

export default new RoomRepository();
