import express from 'express';
import {
  getAllRooms,
  getRoom,
  createRoom,
  getRoomsForHotel
} from '../controllers/roomController.js';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';

// mergeParams allows access to params from other routers (e.g., /hotels/:hotelId/rooms)
const router = express.Router({ mergeParams: true });

router
  .route('/')
  .get(getRoomsForHotel)
  .post(protect, restrictTo('Admin', 'Manager'), createRoom);

router
  .route('/all')
  .get(getAllRooms);

router
  .route('/:id')
  .get(getRoom);

export default router;
