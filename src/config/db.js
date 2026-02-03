const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // This pulls the URI from your .env file
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB Connected Successfully...");
    } catch (err) {
        console.error("❌ MongoDB Connection Error:", err.message);
        process.exit(1); // Stop the app if DB fails
    }
};

// YOU WERE LIKELY MISSING THIS LINE:
module.exports = connectDB;