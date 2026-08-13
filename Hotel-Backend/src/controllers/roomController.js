import { asyncHandler } from '../utils/asyncHandler.js';
import RoomService from '../services/RoomService.js';
import { successResponse } from '../utils/response.js';

export const getAllRooms = asyncHandler(async (req, res) => {
  const rooms = await RoomService.getAllRooms(req.query);
  successResponse(res, 200, 'Rooms retrieved successfully', {
    results: rooms.length,
    rooms
  });
});

export const getRoom = asyncHandler(async (req, res) => {
  const room = await RoomService.getRoomById(req.params.id);
  successResponse(res, 200, 'Room retrieved successfully', { room });
});

// Create a room specifically inside a hotel
export const createRoom = asyncHandler(async (req, res) => {
  // If route is /api/v1/hotels/:hotelId/rooms
  const hotelId = req.params.hotelId || req.body.hotel;
  const newRoom = await RoomService.createRoom(hotelId, req.body);
  successResponse(res, 201, 'Room created successfully', { room: newRoom });
});

export const getRoomsForHotel = asyncHandler(async (req, res) => {
  const rooms = await RoomService.getRoomsByHotel(req.params.hotelId);
  successResponse(res, 200, 'Hotel rooms retrieved successfully', {
    results: rooms.length,
    rooms
  });
});
