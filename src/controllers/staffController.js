const Staff = require('../models/Staff');

exports.getAllStaff = async (req, res, next) => {
  try {
    const { category, shift, search } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (shift) filter.shift = shift;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
      ];
    }

    const staff = await Staff.find(filter).populate('user', 'email');
    res.json({ success: true, count: staff.length, data: staff });
  } catch (error) {
    next(error);
  }
};

exports.getStaffByCategory = async (req, res, next) => {
  try {
    const staff = await Staff.find({ category: req.params.category })
      .populate('user', 'email phone');
    res.json({ success: true, count: staff.length, data: staff });
  } catch (error) {
    next(error);
  }
};

exports.createStaff = async (req, res, next) => {
  try {
    const staff = await Staff.create(req.body);
    res.status(201).json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
};

exports.updateStaff = async (req, res, next) => {
  try {
    const staff = await Staff.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    res.json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
};

exports.deleteStaff = async (req, res, next) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);
    if (!staff) {
      return res.status(404).json({ success: false, message: 'Staff not found' });
    }
    res.json({ success: true, message: 'Staff deleted' });
  } catch (error) {
    next(error);
  }
};