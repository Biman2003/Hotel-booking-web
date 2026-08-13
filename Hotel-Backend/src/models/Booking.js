import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    hotel: {
      type: mongoose.Schema.ObjectId,
      ref: 'Hotel',
      required: [true, 'Booking must belong to a Hotel']
    },
    room: {
      type: mongoose.Schema.ObjectId,
      ref: 'Room',
      required: [true, 'Booking must belong to a Room']
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Booking must belong to a User']
    },
    checkInDate: {
      type: Date,
      required: [true, 'Check-in date is required']
    },
    checkOutDate: {
      type: Date,
      required: [true, 'Check-out date is required']
    },
    guests: {
      adults: {
        type: Number,
        required: true,
        default: 1
      },
      children: {
        type: Number,
        default: 0
      }
    },
    totalPrice: {
      type: Number,
      required: [true, 'Booking must have a total price']
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'CheckedIn', 'CheckedOut', 'Cancelled'],
      default: 'Pending'
    },
    specialRequests: String,
    paymentStatus: {
      type: String,
      enum: ['Unpaid', 'Partial', 'Paid', 'Refunded'],
      default: 'Unpaid'
    },
    cancellationReason: String,
    isActive: {
      type: Boolean,
      default: true,
      select: false
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Calculate total nights
bookingSchema.virtual('totalNights').get(function () {
  if (this.checkInDate && this.checkOutDate) {
    const diffTime = Math.abs(this.checkOutDate - this.checkInDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
  return 0;
});

// Index to prevent overlapping bookings for the same room (though application logic handles this better)
bookingSchema.index({ room: 1, checkInDate: 1, checkOutDate: 1 });

// Query middleware to filter out inactive bookings
bookingSchema.pre(/^find/, function () {
  this.find({ isActive: { $ne: false } });
});

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
