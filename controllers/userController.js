const User = require('../models/User');
const Course = require('../models/Course');

// @route   GET /api/users/:id/profile
// @desc    Get user profile info
const getUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }
        res.status(200).json({ user });
    } catch (error) {
        next(error);
    }
};

// @route   GET /api/users/:id/courses
// @desc    Get populated courses for a specific user
const getUserCourses = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).populate('registeredCourses');
        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }
        res.status(200).json({ courses: user.registeredCourses });
    } catch (error) {
        next(error);
    }
};

// @route   PUT /api/users/:id/settings
// @desc    Update user settings (mock update for demonstration)
const updateUserSettings = async (req, res, next) => {
    try {
        const { name, email } = req.body;
        const user = await User.findById(req.params.id);
        
        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        user.name = name || user.name;
        user.email = email || user.email;
        await user.save();

        res.status(200).json({ message: 'Settings updated successfully', user: { name: user.name, email: user.email }});
    } catch (error) {
        next(error);
    }
};

module.exports = { getUserProfile, getUserCourses, updateUserSettings };
