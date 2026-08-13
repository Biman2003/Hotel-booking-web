import express from 'express';
import {
  createBooking,
  getMyBookings,
  getBooking,
  updateBookingStatus
} from '../controllers/bookingController.js';
import { protect, restrictTo } from '../middlewares/authMiddleware.js';

const router = express.Router();

// All booking routes require authentication
router.use(protect);

router
  .route('/')
  .post(createBooking)
  .get(getMyBookings);

router
  .route('/:id')
  .get(getBooking)
  .patch(restrictTo('Admin', 'Manager', 'Receptionist'), updateBookingStatus);

export default router;
