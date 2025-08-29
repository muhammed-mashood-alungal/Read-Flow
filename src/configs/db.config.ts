import mongoose from "mongoose";

const connectDB = () => {
  try {
    mongoose.connect(process.env.MONGO_URL as string);
  } catch (error) {
    console.log("Error in DB connection", error);
  }
};

export default connectDB;
