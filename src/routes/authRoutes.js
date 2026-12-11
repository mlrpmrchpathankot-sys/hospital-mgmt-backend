const express = require('express');
const router = express.Router(); // ⬅️ This line was missing!

const { register, login, getMe } = require('../controllers/authController');
const { requestOtp, verifyOtp } = require('../controllers/otpController');
const { updateDoctorProfile, updateStaffProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

// Original Auth Routes
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);

// New OTP Routes
router.post('/request-otp', requestOtp);
router.post('/verify-otp', verifyOtp);

// New Profile Routes
router.put('/profile/doctor', protect, updateDoctorProfile);
router.put('/profile/staff', protect, updateStaffProfile);

module.exports = router;