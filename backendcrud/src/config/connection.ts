import mongoose from 'mongoose';

const MONGODB_URL = process.env.MONGODB_URL as string;

if (!MONGODB_URL) {
  throw new Error('MONGODB_URL is not defined in environment variables');
}

const connectDB = async (): Promise<typeof mongoose> => {
  try {
    const connection = await mongoose.connect(MONGODB_URL);
    console.log('✅ MongoDB connected successfully');
    return connection;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
