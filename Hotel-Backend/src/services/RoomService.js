import RoomRepository from '../repositories/RoomRepository.js';
import HotelRepository from '../repositories/HotelRepository.js';
import AppError from '../utils/appError.js';

class RoomService {
  async getAllRooms(query) {
    return await RoomRepository.find(query);
  }

  async getRoomById(id) {
    const room = await RoomRepository.findById(id);
    if (!room) {
      throw new AppError('No room found with that ID', 404);
    }
    return room;
  }

  async createRoom(hotelId, roomData) {
    const hotel = await HotelRepository.findById(hotelId);
    if (!hotel) {
      throw new AppError('No hotel found with that ID to attach room to', 404);
    }
    
    roomData.hotel = hotelId;
    return await RoomRepository.create(roomData);
  }

  async getRoomsByHotel(hotelId) {
    return await RoomRepository.findRoomsByHotel(hotelId);
  }

  async checkAvailability(hotelId, guests) {
    return await RoomRepository.checkAvailability(hotelId, guests);
  }
}

export default new RoomService();
