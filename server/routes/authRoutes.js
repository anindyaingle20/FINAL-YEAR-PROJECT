import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { isDatabaseMock } from '../config/db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'college_portal_super_secret_jwt_key_2026';

// In-Memory store fallback when MongoDB local service is absent
const mockUsers = [
  {
    _id: 'user_admin_1',
    name: 'College Administrator',
    email: 'admin@college.edu',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    department: 'Administration',
    studentId: 'ADM-001'
  },
  {
    _id: 'user_student_1',
    name: 'Rahul Sharma',
    email: 'rahul@student.edu',
    passwordHash: bcrypt.hashSync('student123', 10),
    role: 'student',
    department: 'Computer Science & Engineering',
    studentId: 'STU-202601'
  }
];

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department, studentId: user.studentId },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, department } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please enter all required fields' });
    }

    if (isDatabaseMock()) {
      const existing = mockUsers.find(u => u.email === email.toLowerCase());
      if (existing) {
        return res.status(400).json({ success: false, message: 'User already exists with this email' });
      }
      const newUser = {
        _id: 'user_' + Date.now(),
        name,
        email: email.toLowerCase(),
        passwordHash: bcrypt.hashSync(password, 10),
        role: role || 'student',
        department: department || 'Computer Science',
        studentId: 'STU-' + Math.floor(100000 + Math.random() * 900000)
      };
      mockUsers.push(newUser);
      const token = generateToken(newUser);
      return res.status(201).json({
        success: true,
        token,
        user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role, department: newUser.department, studentId: newUser.studentId }
      });
    }

    let user = await User.findOne({ email: email.toLowerCase() });
    if (user) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role || 'student',
      department: department || 'Computer Science'
    });

    const token = generateToken(user);
    res.status(201).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department, studentId: user.studentId }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    if (isDatabaseMock()) {
      const user = mockUsers.find(u => u.email === email.toLowerCase());
      if (user && bcrypt.compareSync(password, user.passwordHash)) {
        const token = generateToken(user);
        return res.json({
          success: true,
          token,
          user: { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department, studentId: user.studentId }
        });
      }
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user);
    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department, studentId: user.studentId }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Current User profile
router.get('/me', protect, async (req, res) => {
  res.json({ success: true, user: req.user });
});

export default router;
