const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['nurse', 'labTechnician', 'radiologist', 'pharmacist', 'wardBoy'],
    required: true,
  },
  role: { type: String, required: true },
  department: String,
  shift: {
    type: String,
    enum: ['morning', 'afternoon', 'night', 'rotating'],
    required: true,
  },
  phone: { type: String, required: true },
  photoUrl: String,
  employeeId: { type: String, unique: true },
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

staffSchema.index({ category: 1, name: 1 });

module.exports = mongoose.model('Staff', staffSchema);