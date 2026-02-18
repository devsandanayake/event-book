import mongoose from 'mongoose';
import env from '../util/env.js';

const DEFAULT_OPTIONS: mongoose.ConnectOptions = {
  retryWrites: true,
  w: 'majority',
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 10000,
  maxPoolSize: 10,
  // autoIndex: false, // set false in production for performance
};

export async function connectDB(uri?: string) {
  const mongoUri = uri ?? env.MONGODB_URI;
  if (!mongoUri) throw new Error('MONGODB_URI is not defined');

  mongoose.connection.on('connected', () => console.log('Connected to MongoDB'));
  mongoose.connection.on('error', (err) => console.error('MongoDB connection error:', err));
  mongoose.connection.on('disconnected', () => console.warn('MongoDB disconnected'));

  try {
    await mongoose.connect(mongoUri, DEFAULT_OPTIONS);
    // graceful shutdown handlers
    const cleanup = async () => { await mongoose.disconnect(); process.exit(0); };
    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);
    return mongoose.connection;
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
}

export default connectDB;