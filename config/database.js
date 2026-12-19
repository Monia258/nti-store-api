import Mongoose from "mongoose";

export default async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is missing in .env");
  await Mongoose.connect(uri);
  console.log("Connected to MONGODB");
}
