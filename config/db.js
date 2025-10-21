const mongoose = require('mongoose');

let connection = null;

const connectDB = async () => {
    if (connection) return connection;
    
    try {
        connection = await mongoose.connect(process.env.MONGO_URI, {
            bufferCommands: true, // Enable command buffering
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000
        });
        console.log(`MongoDB Connected: ${connection.connection.host}`);
        return connection;
    } catch (err) {
        console.error('MongoDB connection error:', err);
        connection = null;
        throw err; // Let the application handle the error
    }
}

module.exports = connectDB;