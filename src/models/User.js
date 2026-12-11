const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, unique: true, sparse: true }, // sparse allows nulls for mobile-only users
  mobile: { type: String, unique: true, required: true },
  password: { type: String, select: false },
  role: { type: String, enum: ['admin', 'doctor', 'staff'], required: true },
  isProfileComplete: { type: Boolean, default: false },
  otp: String,
  otpExpires: Date,
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Password hashing (Works with Mongoose 9)
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);