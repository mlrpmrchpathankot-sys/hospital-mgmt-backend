const Attendance = require('../models/Attendance');

const getDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371e3;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

exports.checkIn = async (req, res, next) => {
  try {
    const { staffId, staffType, staffName, category, latitude, longitude } = req.body;

    const distance = getDistance(
      latitude, longitude,
      parseFloat(process.env.HOSPITAL_LAT),
      parseFloat(process.env.HOSPITAL_LNG)
    );

    if (distance > parseFloat(process.env.GEOFENCE_RADIUS)) {
      return res.status(400).json({
        success: false,
        message: `You are ${Math.round(distance)}m away. Must be within ${process.env.GEOFENCE_RADIUS}m of hospital.`,
      });
    }

    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];

    const existing = await Attendance.findOne({ staffId, date: today });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Already checked in today' });
    }

    const attendance = await Attendance.create({
      staffId,
      staffType,
      staffName,
      category,
      date: today,
      checkIn: timeStr,
      checkInTimestamp: now,
      location: { coordinates: [longitude, latitude] },
      status: 'present',
    });

    res.status(201).json({ success: true, data: attendance });
  } catch (error) {
    next(error);
  }
};

exports.checkOut = async (req, res, next) => {
  try {
    const { staffId } = req.body;
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();

    const attendance = await Attendance.findOne({ staffId, date: today });
    if (!attendance) {
      return res.status(404).json({ success: false, message: 'No check-in found for today' });
    }
    if (attendance.checkOut) {
      return res.status(400).json({ success: false, message: 'Already checked out' });
    }

    attendance.checkOut = now.toTimeString().split(' ')[0];
    attendance.checkOutTimestamp = now;
    await attendance.save();

    res.json({ success: true, data: attendance });
  } catch (error) {
    next(error);
  }
};

exports.getTodayAttendance = async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const { category, status } = req.query;
    const filter = { date: today };

    if (category) filter.category = category;
    if (status) filter.status = status;

    const records = await Attendance.find(filter);

    const summary = {
      total: records.length,
      present: records.filter(r => r.status === 'present').length,
      late: records.filter(r => r.status === 'late').length,
      absent: records.filter(r => r.status === 'absent').length,
      onLeave: records.filter(r => r.status === 'onLeave').length,
    };

    res.json({ success: true, summary, data: records });
  } catch (error) {
    next(error);
  }
};

exports.getMonthlyReport = async (req, res, next) => {
  try {
    const { staffId, month, year } = req.query;
    const filter = {};

    if (staffId) filter.staffId = staffId;
    if (month && year) {
      const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
      const endDate = `${year}-${String(month).padStart(2, '0')}-31`;
      filter.date = { $gte: startDate, $lte: endDate };
    }

    const records = await Attendance.find(filter).sort({ date: -1 });
    res.json({ success: true, count: records.length, data: records });
  } catch (error) {
    next(error);
  }
};