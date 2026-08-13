import BaseRepository from './BaseRepository.js';
import Hotel from '../models/Hotel.js';

class HotelRepository extends BaseRepository {
  constructor() {
    super(Hotel);
  }

  async findFeaturedHotels(limit = 5) {
    return await this.model.find({ isFeatured: true, isActive: true }).limit(limit);
  }

  async searchHotelsByLocation(city, country) {
    const query = {};
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (country) query['location.country'] = new RegExp(country, 'i');
    
    return await this.model.find({ ...query, isActive: true });
  }
}

export default new HotelRepository();
