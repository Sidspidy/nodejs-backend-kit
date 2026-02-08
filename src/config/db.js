import mongoose from "mongoose";
import { env } from "./env.js";
import logger from "./logger.js";

export const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    logger.info("🟢 MongoDB connected");
  } catch (err) {
    logger.error("🔴 MongoDB connection failed", err);
    process.exit(1);
  }
};
