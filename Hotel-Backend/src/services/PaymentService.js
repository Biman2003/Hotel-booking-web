import PaymentRepository from '../repositories/PaymentRepository.js';
import BookingRepository from '../repositories/BookingRepository.js';
import AppError from '../utils/appError.js';
import crypto from 'crypto';

class PaymentService {
  async processPayment(userId, paymentData) {
    const { bookingId, provider, paymentMethod } = paymentData;

    // 1. Verify booking
    const booking = await BookingRepository.findById(bookingId);
    if (!booking) {
      throw new AppError('Booking not found', 404);
    }

    // Ensure user owns the booking
    if (booking.user.toString() !== userId.toString()) {
      throw new AppError('Not authorized to pay for this booking', 403);
    }

    if (booking.paymentStatus === 'Paid') {
      throw new AppError('Booking is already paid', 400);
    }

    // 2. MOCK Payment Processing (e.g., Stripe/Razorpay SDK integration goes here)
    const transactionId = crypto.randomBytes(16).toString('hex');
    const amount = booking.totalPrice;

    // 3. Create Payment Record
    const payment = await PaymentRepository.create({
      booking: bookingId,
      user: userId,
      transactionId,
      provider,
      paymentMethod,
      amount,
      status: 'Completed'
    });

    // 4. Update Booking Status
    await BookingRepository.updateById(bookingId, { paymentStatus: 'Paid', status: 'Confirmed' });

    return payment;
  }

  async getPaymentsByUser(userId) {
    return await PaymentRepository.findPaymentsByUser(userId);
  }
}

export default new PaymentService();
