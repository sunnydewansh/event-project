/**
 * Auth Routes
 * POST /api/auth/register  - Register new user
 * POST /api/auth/login     - Login
 * GET  /api/auth/profile   - Get profile (protected)
 */
const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getProfile,
  registerValidation,
  loginValidation,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', registerValidation, registerUser);
router.post('/login', loginValidation, loginUser);
router.get('/profile', protect, getProfile);

module.exports = router;
