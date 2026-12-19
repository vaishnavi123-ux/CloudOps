
const mongoose = require("mongoose");
const dns = require("node:dns");

// Workaround for local DNS resolution issues
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not configured");
    }

    const connection = await mongoose.connect(
        process.env.MONGO_URI,
        {
            serverSelectionTimeoutMS: 15000
        }
    );

    console.log("MongoDB connected successfully");
    console.log(`Database: ${connection.connection.name}`);
};

module.exports = connectDB;
