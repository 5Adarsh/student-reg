const Course = require('../models/Course');
const User = require('../models/User');

// @route   GET /api/courses
// @desc    Get all courses
const fetchCourses = async (req, res, next) => {
    try {
        const courses = await Course.find();
        res.status(200).json({ courses });
    } catch (error) {
        next(error); // Pass error to global error handler
    }
};

// @route   POST /api/courses/register
// @desc    Register for a course
const registerForCourse = async (req, res, next) => {
    try {
        const { userId, courseId } = req.body;

        // Basic validation
        if (!userId || !courseId) {
            res.status(400);
            throw new Error('Please provide both userId and courseId');
        }

        const user = await User.findById(userId);
        const course = await Course.findById(courseId);

        if (!user || !course) {
            res.status(404);
            throw new Error('User or Course not found');
        }

        // Check if already registered
        if (course.enrolledStudents.includes(userId)) {
            res.status(400);
            throw new Error('User is already registered for this course');
        }

        // Add user to course
        course.enrolledStudents.push(userId);
        await course.save();

        // Add course to user
        user.registeredCourses.push(courseId);
        await user.save();

        res.status(200).json({ message: 'Successfully registered for the course' });
    } catch (error) {
        next(error); // Pass error to global error handler
    }
};

// @route   POST /api/courses
// @desc    Create a course (For testing purposes)
const addCourse = async (req, res, next) => {
    try {
        const { title, description, instructor, capacity } = req.body;
        
        if (!title || !description || !instructor) {
            res.status(400);
            throw new Error('Please provide title, description and instructor');
        }

        const course = await Course.create({ title, description, instructor, capacity });
        res.status(201).json({ message: 'Course created successfully', course });
    } catch (error) {
        next(error);
    }
};

module.exports = { fetchCourses, registerForCourse, addCourse };
