const express = require('express');
const router = express.Router();
const {
  getAllStaff, getStaffByCategory, createStaff, updateStaff, deleteStaff,
} = require('../controllers/staffController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, getAllStaff)
  .post(protect, authorize('admin'), createStaff);

router.get('/by-category/:category', protect, getStaffByCategory);

router.route('/:id')
  .put(protect, authorize('admin'), updateStaff)
  .delete(protect, authorize('admin'), deleteStaff);

module.exports = router;