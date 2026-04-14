const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Fallback connecting natively to the user's explicit Atlas Cluster!
        const dbURI = process.env.MONGO_URI || 'mongodb+srv://adarshkakatkar_db_user:<db_password>@cluster0.tm0om7m.mongodb.net/student-registration?retryWrites=true&w=majority&appName=Cluster0';
        const conn = await mongoose.connect(dbURI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;
