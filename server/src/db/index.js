import mongoose from "mongoose";
import { configDotenv } from "dotenv";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
    console.log("MongoDB connected");
    console.log("DB NAME:", connectionInstance.connection.name);
    console.log("DB HOST:", connectionInstance.connection.host);
  } catch (error) {
    console.error("MongoDB connection error", error);
    process.exit(1);
  }
};
export default connectDB;
