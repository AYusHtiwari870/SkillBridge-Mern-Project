import mongoose from "mongoose";

const connectToDB = async () => {
  try {
    const MONGODB_URL =process.env.MONGODB_URL || "mongodb://localhost:27017/Freelancing-Platform";
    await mongoose.connect(MONGODB_URL);
    console.log("Database Connected Successfully!");
  } catch (err) {
    console.log("Some Error Occur while Connecting to db...");
    console.log("Error : ", err.message);
  }
};
export default connectToDB;
