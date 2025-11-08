
import mongoose from "mongoose";

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/vibe_commerce_mock_cart";
  try {
    await mongoose.connect(mongoURI);
    console.log(" Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
