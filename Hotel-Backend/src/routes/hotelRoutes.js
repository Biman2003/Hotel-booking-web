import express from 'express';
import {
  getAllHotels,
  getHotel,
  createHotel,
  updateHotel,
  deleteHotel,
  getFeaturedHotels
} from '../controllers/hotelController.js';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';
import roomRouter from './roomRoutes.js';

const router = express.Router();

// Nested route for rooms belonging to a specific hotel
router.use('/:hotelId/rooms', roomRouter);

router.get('/featured', getFeaturedHotels);

router
  .route('/')
  .get(getAllHotels)
  .post(protect, restrictTo('Admin'), createHotel);

router
  .route('/:id')
  .get(getHotel)
  .patch(protect, restrictTo('Admin', 'Manager'), updateHotel)
  .delete(protect, restrictTo('Admin'), deleteHotel);

export default router;
