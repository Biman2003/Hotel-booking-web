import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    hotel: {
      type: mongoose.Schema.ObjectId,
      ref: 'Hotel',
      required: [true, 'Room must belong to a hotel']
    },
    title: {
      type: String,
      required: [true, 'A room must have a title'],
      trim: true
    },
    roomNumber: {
      type: String,
      required: [true, 'A room must have a room number']
    },
    category: {
      type: String,
      enum: ['Standard', 'Deluxe', 'Suite', 'Penthouse', 'Villa'],
      default: 'Standard'
    },
    description: {
      type: String,
      required: [true, 'A room must have a description']
    },
    pricePerNight: {
      type: Number,
      required: [true, 'A room must have a price per night']
    },
    discountPrice: {
      type: Number,
      validate: {
        validator: function (val) {
          // 'this' only points to current doc on NEW document creation
          return val < this.pricePerNight;
        },
        message: 'Discount price ({VALUE}) should be below regular price'
      }
    },
    maxGuests: {
      adults: {
        type: Number,
        required: true,
        default: 2
      },
      children: {
        type: Number,
        default: 0
      }
    },
    bedType: {
      type: String,
      enum: ['Single', 'Double', 'Queen', 'King', 'Twin'],
      required: true
    },
    sizeSqFt: Number,
    images: [String],
    amenities: [String],
    isAvailable: {
      type: Boolean,
      default: true
    },
    maintenanceStatus: {
      type: String,
      enum: ['Clean', 'Dirty', 'Under Maintenance'],
      default: 'Clean'
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Compound index to ensure room numbers are unique within a specific hotel
roomSchema.index({ hotel: 1, roomNumber: 1 }, { unique: true });

const Room = mongoose.model('Room', roomSchema);

export default Room;
