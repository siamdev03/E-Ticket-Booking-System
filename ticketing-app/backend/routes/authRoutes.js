const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// User Registration Route
// Endpoint: POST /api/auth/signup
router.post('/signup', registerUser);

// User Login Route
// Endpoint: POST /api/auth/login
router.post('/login', loginUser);

module.exports = router;