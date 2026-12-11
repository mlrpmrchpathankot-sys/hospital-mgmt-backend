const Doctor = require('../models/Doctor');
const Staff = require('../models/Staff');
const User = require('../models/User');

exports.updateDoctorProfile = async (req, res, next) => {
  try {
    // ⬇️ SECURITY CHECK: Prevent updates if profile is already complete
    if (req.user.isProfileComplete) {
      return res.status(403).json({ success: false, message: 'Profile locked. Please request Admin for changes.' });
    }

    const doctor = await Doctor.findOneAndUpdate(
      { user: req.user.id },
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    
    await User.findByIdAndUpdate(req.user.id, { isProfileComplete: true });
    
    res.json({ success: true, data: doctor });
  } catch (error) {
    next(error);
  }
};

exports.updateStaffProfile = async (req, res, next) => {
  try {
    // ⬇️ SECURITY CHECK: Prevent updates if profile is already complete
    if (req.user.isProfileComplete) {
      return res.status(403).json({ success: false, message: 'Profile locked. Please request Admin for changes.' });
    }

    const staff = await Staff.findOneAndUpdate(
      { user: req.user.id },
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    
    await User.findByIdAndUpdate(req.user.id, { isProfileComplete: true });
    
    res.json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
};