import mongoose from "mongoose";
export const connectDB = async () => {
    try {
        const MONGODB_URL = process.env.MONGODB_URL;
        if(!MONGODB_URL) {
            throw new Error("MONGODB_URL is not defined");
        }
        await mongoose.connect(MONGODB_URL).then(() => {
            console.log("✅ Database connected");
        }).catch(() => {
            console.log("❌ Database connection failed");
            process.exit(1);
        })
    } catch (error) {
        console.log("❌ Database connection failed");
        process.exit(1);
    }
}