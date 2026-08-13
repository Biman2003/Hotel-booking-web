import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.ObjectId,
      ref: 'Booking',
      required: [true, 'Payment must belong to a Booking']
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Payment must belong to a User']
    },
    transactionId: {
      type: String,
      required: [true, 'Payment must have a transaction ID'],
      unique: true
    },
    provider: {
      type: String,
      enum: ['Stripe', 'Razorpay', 'PayPal', 'Cash'],
      required: true
    },
    amount: {
      type: Number,
      required: [true, 'Payment must have an amount']
    },
    currency: {
      type: String,
      default: 'USD'
    },
    status: {
      type: String,
      enum: ['Pending', 'Completed', 'Failed', 'Refunded'],
      default: 'Pending'
    },
    paymentMethod: {
      type: String, // e.g., 'Credit Card', 'Bank Transfer'
      required: true
    },
    receiptUrl: String
  },
  {
    timestamps: true
  }
);

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
