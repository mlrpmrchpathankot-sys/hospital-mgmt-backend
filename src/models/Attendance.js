const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  staffId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'staffType',
  },
  staffType: {
    type: String,
    enum: ['Doctor', 'Staff'],
    required: true,
  },
  staffName: { type: String, required: true },
  category: String,
  date: { type: String, required: true },
  checkIn: { type: String },
  checkOut: { type: String },
  checkInTimestamp: Date,
  checkOutTimestamp: Date,
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'late', 'onLeave', 'halfDay'],
    default: 'present',
  },
  notes: String,
}, { timestamps: true });

attendanceSchema.index({ staffId: 1, date: 1 }, { unique: true });
attendanceSchema.index({ date: 1 });

module.exports = mongoose.model('Attendance', attendanceSchema);