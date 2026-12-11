const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Staff = require('../models/Staff');

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await User.deleteMany({});
    await Doctor.deleteMany({});
    await Staff.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@hospital.com',
      password: 'admin123',
      role: 'admin',
      phone: '1234567890',
    });

    // Create doctors
    const doctor1 = await User.create({
      name: 'Dr. John Smith',
      email: 'john@hospital.com',
      password: 'doctor123',
      role: 'doctor',
      phone: '9876543210',
    });

    const doctor2 = await User.create({
      name: 'Dr. Sarah Johnson',
      email: 'sarah@hospital.com',
      password: 'doctor123',
      role: 'doctor',
      phone: '9876543211',
    });

    await Doctor.create([
      {
        user: doctor1._id,
        name: 'Dr. John Smith',
        specialization: 'Cardiology',
        qualification: 'MD, FACC',
        registrationNo: 'MC12345',
        department: 'Cardiology',
        experience: 15,
        phone: '9876543210',
        schedule: [
          { day: 'Monday', startTime: '09:00', endTime: '17:00' },
          { day: 'Wednesday', startTime: '09:00', endTime: '17:00' },
          { day: 'Friday', startTime: '09:00', endTime: '13:00' },
        ],
      },
      {
        user: doctor2._id,
        name: 'Dr. Sarah Johnson',
        specialization: 'Neurology',
        qualification: 'MBBS, MD, DM',
        registrationNo: 'MC12346',
        department: 'Neurology',
        experience: 12,
        phone: '9876543211',
        schedule: [
          { day: 'Tuesday', startTime: '10:00', endTime: '18:00' },
          { day: 'Thursday', startTime: '10:00', endTime: '18:00' },
        ],
      },
    ]);

    // Create staff
    const staffData = [
      { name: 'Nancy Williams', email: 'nancy@hospital.com', category: 'nurse', role: 'Senior Nurse', shift: 'morning' },
      { name: 'Robert Davis', email: 'robert@hospital.com', category: 'labTechnician', role: 'Lab Technician', shift: 'morning' },
      { name: 'Emily Chen', email: 'emily@hospital.com', category: 'radiologist', role: 'Radiology Tech', shift: 'afternoon' },
      { name: 'Michael Brown', email: 'michael@hospital.com', category: 'pharmacist', role: 'Pharmacist', shift: 'morning' },
      { name: 'Lisa Anderson', email: 'lisa@hospital.com', category: 'wardBoy', role: 'Ward Assistant', shift: 'night' },
    ];

    for (const s of staffData) {
      const user = await User.create({
        name: s.name,
        email: s.email,
        password: 'staff123',
        role: 'staff',
        phone: '98765432' + Math.floor(Math.random() * 99),
      });
      await Staff.create({
        user: user._id,
        name: s.name,
        category: s.category,
        role: s.role,
        shift: s.shift,
        phone: user.phone,
        employeeId: 'EMP' + Math.floor(Math.random() * 9000 + 1000),
      });
    }

    console.log('✅ Seed data created successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('   Admin:  admin@hospital.com / admin123');
    console.log('   Doctor: john@hospital.com / doctor123');
    console.log('   Staff:  nancy@hospital.com / staff123');
    console.log('\n🚀 Now run: npm run dev');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seed();