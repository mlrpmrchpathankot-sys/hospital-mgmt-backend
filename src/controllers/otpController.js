const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Mock SMS function (Replace with Twilio/Fast2SMS in production)
const sendSMS = async (mobile, otp) => {
  console.log(`📱 Sending OTP ${otp} to ${mobile}`);
  // In production: await twilioClient.messages.create({ body: `Your OTP is ${otp}`, from: '+1234567890', to: mobile });
};

exports.requestOtp = async (req, res, next) => {
  try {
    const { mobile } = req.body;
    const user = await User.findOne({ mobile, isActive: true });

    if (!user) {
      return res.status(404).json({ success: false, message: 'Mobile number not registered. Contact Admin.' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    await sendSMS(mobile, otp);

    res.json({ success: true, message: 'OTP sent successfully' });
  } catch (error) {
    next(error);
  }
};

exports.verifyOtp = async (req, res, next) => {
  try {
    const { mobile, otp } = req.body;
    const user = await User.findOne({ mobile });

    if (!user || user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    // Clear OTP
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        mobile: user.mobile,
        role: user.role,
        isProfileComplete: user.isProfileComplete,
      },
    });
  } catch (error) {
    next(error);
  }
};