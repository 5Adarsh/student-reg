const express = require('express');
const { fetchCourses, registerForCourse, addCourse } = require('../controllers/courseController');

const router = express.Router();

// Fetch all available courses
router.get('/', fetchCourses);

// Add a test course
router.post('/', addCourse);

// Register a student for a specific course
router.post('/register', registerForCourse);

module.exports = router;
