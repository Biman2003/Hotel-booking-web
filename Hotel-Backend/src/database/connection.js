import mongoose from 'mongoose';
import logger from '../utils/logger.js';
import { MongoMemoryServer } from 'mongodb-memory-server';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 2000 });
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    logger.warn(`Failed to connect to local MongoDB: ${error.message}. Starting Memory Server...`);
    try {
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      const conn = await mongoose.connect(mongoUri);
      logger.info(`In-Memory MongoDB Connected: ${mongoUri}`);
    } catch (memError) {
      logger.error(`Memory Server Error: ${memError.message}`);
      process.exit(1);
    }
  }
};

export default connectDB;
