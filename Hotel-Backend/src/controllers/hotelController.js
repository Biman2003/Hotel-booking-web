import { asyncHandler } from '../utils/asyncHandler.js';
import HotelService from '../services/HotelService.js';
import { successResponse } from '../utils/response.js';

export const getAllHotels = asyncHandler(async (req, res) => {
  const hotels = await HotelService.getAllHotels(req.query);
  successResponse(res, 200, 'Hotels retrieved successfully', {
    results: hotels.length,
    hotels
  });
});

export const getHotel = asyncHandler(async (req, res) => {
  const hotel = await HotelService.getHotelById(req.params.id);
  successResponse(res, 200, 'Hotel retrieved successfully', { hotel });
});

export const createHotel = asyncHandler(async (req, res) => {
  const newHotel = await HotelService.createHotel(req.body);
  successResponse(res, 201, 'Hotel created successfully', { hotel: newHotel });
});

export const updateHotel = asyncHandler(async (req, res) => {
  const hotel = await HotelService.updateHotel(req.params.id, req.body);
  successResponse(res, 200, 'Hotel updated successfully', { hotel });
});

export const deleteHotel = asyncHandler(async (req, res) => {
  await HotelService.deleteHotel(req.params.id);
  successResponse(res, 204, 'Hotel deleted successfully');
});

export const getFeaturedHotels = asyncHandler(async (req, res) => {
  const hotels = await HotelService.getFeaturedHotels();
  successResponse(res, 200, 'Featured hotels retrieved', { hotels });
});
