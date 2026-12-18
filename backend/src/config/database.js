import mongoose from "mongoose";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

/**
 * Establishes connection to MongoDB using the configured URI.
 */
export const connectDatabase = async () => {
  await mongoose.connect(env.mongodbUri);
  logger.info("Database connected");
};

/**
 * Gracefully closes the active MongoDB connection.
 */
export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
};
