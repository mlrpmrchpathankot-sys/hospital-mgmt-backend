const express = require('express');
const router = express.Router();
const {
  checkIn, checkOut, getTodayAttendance, getMonthlyReport,
} = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');

router.post('/check-in', protect, checkIn);
router.post('/check-out', protect, checkOut);
router.get('/today', protect, getTodayAttendance);
router.get('/report', protect, authorize('admin'), getMonthlyReport);

module.exports = router;