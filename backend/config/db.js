const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;

        console.log("Checking MongoDB URI...");

        const parsed = new URL(uri);
        console.log("MongoDB hostname:", parsed.hostname);
        console.log("Database:", parsed.pathname);

        await mongoose.connect(uri);

        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.log("MongoDB Connection Failed:", error.message);
        throw error;
    }
};

module.exports = connectDB;