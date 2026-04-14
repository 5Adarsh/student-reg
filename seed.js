require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('./models/Course');
const User = require('./models/User');

const SEED_URI = 'mongodb://localhost:27018/student-registration';

const seedDatabase = async () => {
    try {
        await mongoose.connect(SEED_URI);
        console.log('Connected to Docker MongoDB for seeding...');

        // Clear existing data
        await Course.deleteMany({});
        await User.deleteMany({});
        console.log('Cleared existing courses and users...');

        // 1. Create Users
        const sampleUsers = [
            { name: 'Adarsh', email: 'adarsh@example.com', password: 'password123' },
            { name: 'Ravi', email: 'ravi@example.com', password: 'password123' },
            { name: 'Priya', email: 'priya@example.com', password: 'password123' }
        ];

        const createdUsers = await User.insertMany(sampleUsers);
        console.log('✅ Successfully seeded Users (Adarsh, Ravi, Priya)!');
        console.log('   -> Login for testing: adarsh@example.com / password123');

        // 2. Create Courses
        const sampleCourses = [
            {
                title: 'Data Structures and Algorithms',
                description: 'Master DS & Algo concepts asked in FAANG interviews.',
                instructor: 'Abdul Bari',
                capacity: 50
            },
            {
                title: 'Web Development Bootcamp',
                description: 'Comprehensive guide to modern web development.',
                instructor: 'Hitesh Choudhary',
                capacity: 40
            },
            {
                title: 'Machine Learning A-Z',
                description: 'Solve real-world AI problems using Python.',
                instructor: 'Andrew Ng',
                capacity: 25
            }
        ];

        const createdCourses = await Course.insertMany(sampleCourses);
        console.log('✅ Successfully seeded Courses!');

        // 3. Register Adarsh into the first course
        const adarsh = await User.findOne({ email: 'adarsh@example.com' });
        const firstCourse = await Course.findOne({ title: 'Data Structures and Algorithms' });

        adarsh.registeredCourses.push(firstCourse._id);
        await adarsh.save();

        firstCourse.enrolledStudents.push(adarsh._id);
        await firstCourse.save();

        console.log(`✅ Pre-enrolled Adarsh in course: "${firstCourse.title}"!`);

        process.exit();
    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
};

seedDatabase();
