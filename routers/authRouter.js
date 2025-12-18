const authController = require('../controllers/authController');
const express = require('express');
const router = express.Router();


// Route to register a new user

router.post('/register', authController.registerUser);

// Route to sign in an existing user
router.post('/signin', authController.signin);

// Export the router
module.exports = router;