import { asyncHandler } from '../utils/asyncHandler.js';
import PaymentService from '../services/PaymentService.js';
import { successResponse } from '../utils/response.js';

export const processPayment = asyncHandler(async (req, res) => {
  const payment = await PaymentService.processPayment(req.user.id, req.body);
  successResponse(res, 201, 'Payment processed successfully', { payment });
});

export const getMyPayments = asyncHandler(async (req, res) => {
  const payments = await PaymentService.getPaymentsByUser(req.user.id);
  successResponse(res, 200, 'Payments retrieved successfully', {
    results: payments.length,
    payments
  });
});
