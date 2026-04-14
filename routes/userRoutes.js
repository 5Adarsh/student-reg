const express = require('express');
const { getUserProfile, getUserCourses, updateUserSettings } = require('../controllers/userController');

const router = express.Router();

router.get('/:id/profile', getUserProfile);
router.get('/:id/courses', getUserCourses);
router.put('/:id/settings', updateUserSettings);

module.exports = router;
