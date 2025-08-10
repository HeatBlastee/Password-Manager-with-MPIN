import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({});
const MONGO_URI = process.env.MONGO_URI as string;

export const dbConnect = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Error connecting database"+error);
        process.exit(1);
    }
}