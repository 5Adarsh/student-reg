const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Fallback string automatically used on cloud endpoints that lack an .env file
        const dbURI = process.env.MONGO_URI || 'mongodb+srv://admin:admin123@cluster0.example.mongodb.net/student-registration?retryWrites=true&w=majority';
        const conn = await mongoose.connect(dbURI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;
