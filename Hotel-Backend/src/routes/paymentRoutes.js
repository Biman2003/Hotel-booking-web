import express from 'express';
import {
  processPayment,
  getMyPayments
} from '../controllers/paymentController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// All payment routes require authentication
router.use(protect);

router
  .route('/')
  .post(processPayment)
  .get(getMyPayments);

export default router;
