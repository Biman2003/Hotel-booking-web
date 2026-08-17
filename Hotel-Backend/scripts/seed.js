import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Hotel from '../src/models/Hotel.js';
import Room from '../src/models/Room.js';
import User from '../src/models/User.js';

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const hotels = [
  {
    name: 'The Grand Royale',
    description: 'Experience unparalleled luxury in the heart of the city. The Grand Royale offers breathtaking views, exquisite dining, and world-class spa facilities.',
    location: {
      address: '123 Luxury Avenue',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10001',
      coordinates: [-73.98513, 40.758896]
    },
    starRating: 5,
    images: [
      'https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80'
    ],
    amenities: ['Pool', 'Spa', 'Gym', 'Restaurant', 'Bar', 'Room Service'],
    facilities: ['Conference Room', 'Business Center', 'Parking'],
    isFeatured: true
  },
  {
    name: 'Oceanside Resort & Spa',
    description: 'Wake up to the sound of waves. Our pristine beachfront property offers the perfect escape from the daily grind.',
    location: {
      address: '456 Coastal Highway',
      city: 'Miami',
      state: 'FL',
      country: 'USA',
      zipCode: '33139',
      coordinates: [-80.1300, 25.7906]
    },
    starRating: 4.5,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?auto=format&fit=crop&q=80'
    ],
    amenities: ['Private Beach', 'Infinity Pool', 'Spa', 'Tennis Court'],
    facilities: ['Water Sports Center', 'Kids Club'],
    isFeatured: true
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for Seeding');

    await Hotel.deleteMany();
    await Room.deleteMany();
    await User.deleteMany();
    console.log('Existing data cleared');

    const createdHotels = await Hotel.insertMany(hotels);
    console.log('Hotels seeded!');

    const rooms = [
      {
        hotel: createdHotels[0]._id,
        title: 'Presidential Suite',
        roomNumber: '1001',
        category: 'Suite',
        description: 'The ultimate luxury experience with panoramic city views.',
        pricePerNight: 1200,
        maxGuests: { adults: 2, children: 1 },
        bedType: 'King',
        images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80']
      },
      {
        hotel: createdHotels[0]._id,
        title: 'Deluxe City View',
        roomNumber: '1002',
        category: 'Deluxe',
        description: 'Spacious room with modern amenities and stunning city views.',
        pricePerNight: 450,
        maxGuests: { adults: 2, children: 2 },
        bedType: 'Queen',
        images: ['https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80']
      },
      {
        hotel: createdHotels[1]._id,
        title: 'Oceanfront Villa',
        roomNumber: 'V-01',
        category: 'Villa',
        description: 'Private villa with direct beach access and personal plunge pool.',
        pricePerNight: 1500,
        maxGuests: { adults: 4, children: 2 },
        bedType: 'King',
        images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80']
      }
    ];

    await Room.insertMany(rooms);
    console.log('Rooms seeded!');

    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
