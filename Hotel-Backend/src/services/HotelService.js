import HotelRepository from '../repositories/HotelRepository.js';
import AppError from '../utils/appError.js';

class HotelService {
  async getAllHotels(query) {
    // Basic filter logic, can be expanded to full API Features class
    return await HotelRepository.find(query);
  }

  async getHotelById(id) {
    const hotel = await HotelRepository.findById(id, 'rooms reviews');
    if (!hotel) {
      throw new AppError('No hotel found with that ID', 404);
    }
    return hotel;
  }

  async createHotel(hotelData) {
    return await HotelRepository.create(hotelData);
  }

  async updateHotel(id, hotelData) {
    const hotel = await HotelRepository.updateById(id, hotelData);
    if (!hotel) {
      throw new AppError('No hotel found with that ID', 404);
    }
    return hotel;
  }

  async deleteHotel(id) {
    const hotel = await HotelRepository.softDelete(id);
    if (!hotel) {
      throw new AppError('No hotel found with that ID', 404);
    }
    return hotel;
  }

  async getFeaturedHotels() {
    return await HotelRepository.findFeaturedHotels();
  }
}

export default new HotelService();
