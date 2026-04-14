const User = require('../models/User');

// @route   POST /api/auth/register
// @desc    Register new user
const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        
        // Basic validation
        if (!name || !email || !password) {
            res.status(400);
            throw new Error('Please provide all required fields');
        }

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            res.status(400);
            throw new Error('User already exists');
        }

        // Create user (Using plain text password to keep it simple as per request)
        const user = await User.create({ name, email, password });
        
        res.status(201).json({ 
            message: 'User registered successfully',
            userId: user._id,
            name: user.name,
            email: user.email
        });
    } catch (error) {
        next(error); // Pass error to global error handler
    }
};

// @route   POST /api/auth/login
// @desc    Login user
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Basic validation
        if (!email || !password) {
            res.status(400);
            throw new Error('Please provide email and password');
        }

        // Find user by email
        const user = await User.findOne({ email });
        
        // Password check
        if (user && user.password === password) {
            res.status(200).json({ 
                message: 'Login successful', 
                userId: user._id, 
                name: user.name 
            });
        } else {
            res.status(401);
            throw new Error('Invalid email or password');
        }
    } catch (error) {
        next(error); // Pass error to global error handler
    }
};

module.exports = { registerUser, loginUser };
