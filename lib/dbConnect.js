import mongoose from 'mongoose';

// For development, set this to true in .env.local to bypass MongoDB connection
const DEV_MODE = process.env.DEV_MODE === 'true';

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/auth-api';

// In-memory mock database for development
let mockDB = {};

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  // If in development mode, use mock database
  if (DEV_MODE) {
    console.log('Using development mode with mock database');
    return { connection: { mock: true } };
  }
  
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    try {
      cached.promise = mongoose.connect(MONGODB_URI, opts)
        .then((mongoose) => {
          console.log('Connected to MongoDB');
          return mongoose;
        });
    } catch (error) {
      console.error('MongoDB connection error:', error);
      // In case of error, fall back to development mode
      console.log('Falling back to development mode with mock database');
      return { connection: { mock: true } };
    }
  }
  
  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    // In case of error, fall back to development mode
    console.log('Falling back to development mode with mock database');
    return { connection: { mock: true } };
  }
}

export default dbConnect;