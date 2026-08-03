import mongoose from 'mongoose';

let isMockMode = false;

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/college-portal', {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    isMockMode = false;
  } catch (error) {
    console.warn(`[Database Warning] Local MongoDB connection failed: ${error.message}`);
    console.log(`[Database] Running in High-Reliability In-Memory Storage Mode for local development.`);
    isMockMode = true;
  }
};

export const isDatabaseMock = () => isMockMode;
