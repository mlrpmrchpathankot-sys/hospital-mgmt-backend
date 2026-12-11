// src/middleware/auth.js
const jwt = require('jsonwebtoken');

// ⚠️ IMPORTANT: Change '../models/User' to the actual path of your User model file!
const User = require('../models/User'); 

// 1. Protect Middleware (Verifies the JWT token)
const protect = async (req, res, next) => {
  let token;

  // Check for token in the Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user object to the request (excluding the password)
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authorized, user not found' });
    }

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
  }
};

// 2. Authorize Middleware (Checks if the user's role is allowed)
// Note: It MUST return a function because we call it like authorize('admin')
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user?.role}' is not authorized to access this route`,
      });
    }
    next();
  };
};

// 3. Export BOTH functions so doctorRoutes.js can import them
module.exports = { protect, authorize };