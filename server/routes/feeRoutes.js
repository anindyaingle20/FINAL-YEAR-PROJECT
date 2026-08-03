import express from 'express';
import Fee from '../models/Fee.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { isDatabaseMock } from '../config/db.js';

const router = express.Router();

let mockFees = [
  {
    _id: 'fee_1',
    feeCode: 'FEE-1001',
    course: 'B.Tech Computer Science & Engineering',
    tuitionFee: 45000,
    examFee: 3000,
    libraryFee: 2000,
    totalAmount: 50000,
    dueDate: '2026-09-30',
    academicYear: '2026-2027'
  },
  {
    _id: 'fee_2',
    feeCode: 'FEE-1002',
    course: 'B.Tech Information Technology',
    tuitionFee: 42000,
    examFee: 3000,
    libraryFee: 2000,
    totalAmount: 47000,
    dueDate: '2026-09-30',
    academicYear: '2026-2027'
  },
  {
    _id: 'fee_3',
    feeCode: 'FEE-1003',
    course: 'B.Tech Electronics & Communication',
    tuitionFee: 40000,
    examFee: 3000,
    libraryFee: 2000,
    totalAmount: 45000,
    dueDate: '2026-09-30',
    academicYear: '2026-2027'
  },
  {
    _id: 'fee_4',
    feeCode: 'FEE-1004',
    course: 'M.Tech Computer Science',
    tuitionFee: 55000,
    examFee: 4000,
    libraryFee: 3000,
    totalAmount: 62000,
    dueDate: '2026-10-15',
    academicYear: '2026-2027'
  }
];

// Get fee structures
router.get('/', async (req, res) => {
  try {
    if (isDatabaseMock()) {
      return res.json({ success: true, fees: mockFees });
    }
    const fees = await Fee.find();
    res.json({ success: true, fees });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Add or update fee structure (Admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { course, tuitionFee, examFee, libraryFee, dueDate, academicYear } = req.body;
    const total = Number(tuitionFee || 0) + Number(examFee || 0) + Number(libraryFee || 0);

    if (isDatabaseMock()) {
      const newFee = {
        _id: 'fee_' + Date.now(),
        feeCode: 'FEE-' + Math.floor(1000 + Math.random() * 9000),
        course,
        tuitionFee: Number(tuitionFee),
        examFee: Number(examFee),
        libraryFee: Number(libraryFee),
        totalAmount: total,
        dueDate: dueDate || '2026-09-30',
        academicYear: academicYear || '2026-2027'
      };
      mockFees.push(newFee);
      return res.status(201).json({ success: true, fee: newFee, message: 'Fee structure added successfully' });
    }

    const fee = await Fee.create({
      course,
      tuitionFee: Number(tuitionFee),
      examFee: Number(examFee),
      libraryFee: Number(libraryFee),
      totalAmount: total,
      dueDate,
      academicYear
    });

    res.status(201).json({ success: true, fee, message: 'Fee structure added successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
