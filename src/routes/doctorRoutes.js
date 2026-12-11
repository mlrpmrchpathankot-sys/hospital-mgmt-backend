const express = require('express');
const router = express.Router();
const {
  getAllDoctors, getDoctor, createDoctor, updateDoctor, deleteDoctor,
} = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, getAllDoctors)
  .post(protect, authorize('admin'), createDoctor);

router.route('/:id')
  .get(protect, getDoctor)
  .put(protect, authorize('admin'), updateDoctor)
  .delete(protect, authorize('admin'), deleteDoctor);

module.exports = router;