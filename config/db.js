import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/url")
    } catch (e) {
        console.error("Failed to connect to db")
    }
}