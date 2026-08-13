import mongoose from 'mongoose';

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'A hotel must have a name'],
      unique: true,
      trim: true,
      maxlength: [100, 'Hotel name must be less than 100 characters']
    },
    description: {
      type: String,
      required: [true, 'A hotel must have a description'],
      trim: true
    },
    location: {
      address: {
        type: String,
        required: [true, 'A hotel must have an address']
      },
      city: {
        type: String,
        required: [true, 'A hotel must have a city']
      },
      state: String,
      country: {
        type: String,
        required: [true, 'A hotel must have a country']
      },
      zipCode: String,
      coordinates: {
        type: [Number], // [longitude, latitude]
        index: '2dsphere'
      }
    },
    starRating: {
      type: Number,
      default: 4,
      min: [1, 'Rating must be above 1.0'],
      max: [5, 'Rating must be below 5.0']
    },
    images: {
      type: [String],
      required: [true, 'A hotel must have at least one image']
    },
    amenities: [
      {
        type: String,
        trim: true
      }
    ],
    facilities: [
      {
        type: String,
        trim: true
      }
    ],
    policies: {
      checkInTime: {
        type: String,
        default: '15:00'
      },
      checkOutTime: {
        type: String,
        default: '11:00'
      },
      cancellationPolicy: String,
      petsAllowed: {
        type: Boolean,
        default: false
      }
    },
    contactInfo: {
      email: String,
      phone: String,
      website: String
    },
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be above 1.0'],
      max: [5, 'Rating must be below 5.0'],
      set: val => Math.round(val * 10) / 10 // 4.666666, 46.6666, 47, 4.7
    },
    ratingsQuantity: {
      type: Number,
      default: 0
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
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

// Virtual populate rooms
hotelSchema.virtual('rooms', {
  ref: 'Room',
  foreignField: 'hotel',
  localField: '_id'
});

// Virtual populate reviews
hotelSchema.virtual('reviews', {
  ref: 'Review',
  foreignField: 'hotel',
  localField: '_id'
});

// Query middleware to filter out inactive hotels
hotelSchema.pre(/^find/, function () {
  this.find({ isActive: { $ne: false } });
});

const Hotel = mongoose.model('Hotel', hotelSchema);

export default Hotel;
