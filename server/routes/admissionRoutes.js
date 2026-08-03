import express from 'express';
import Admission from '../models/Admission.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { isDatabaseMock } from '../config/db.js';

const router = express.Router();

let mockAdmissions = [
  {
    _id: 'adm_1',
    applicationNo: 'ADM-809123',
    studentName: 'Rahul Sharma',
    email: 'rahul@student.edu',
    phone: '+91 98765 43210',
    course: 'B.Tech Computer Science & Engineering',
    marks: 92.5,
    status: 'Approved',
    appliedDate: '2026-07-15T10:30:00Z',
    category: 'General',
    address: 'New Delhi, India',
    remarks: 'Documents verified. Eligibility matched.'
  },
  {
    _id: 'adm_2',
    applicationNo: 'ADM-809124',
    studentName: 'Priya Patel',
    email: 'priya.p@gmail.com',
    phone: '+91 98123 45678',
    course: 'B.Tech Information Technology',
    marks: 88.0,
    status: 'Pending',
    appliedDate: '2026-07-28T14:15:00Z',
    category: 'OBC',
    address: 'Ahmedabad, Gujarat',
    remarks: 'Awaiting Class 12th certificate copy.'
  },
  {
    _id: 'adm_3',
    applicationNo: 'ADM-809125',
    studentName: 'Anand Kumar',
    email: 'anand.k@yahoo.com',
    phone: '+91 97654 32109',
    course: 'B.Tech Electronics & Communication',
    marks: 84.2,
    status: 'Under Review',
    appliedDate: '2026-08-01T09:00:00Z',
    category: 'General',
    address: 'Jaipur, Rajasthan',
    remarks: 'Sent to Department Dean for quota verification.'
  }
];

// Get all admissions (Admin view)
router.get('/', async (req, res) => {
  try {
    if (isDatabaseMock()) {
      return res.json({ success: true, admissions: mockAdmissions });
    }
    const admissions = await Admission.find().sort({ appliedDate: -1 });
    res.json({ success: true, admissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Submit new admission application (Public / Student)
router.post('/', async (req, res) => {
  try {
    const { studentName, email, phone, course, marks, category, address } = req.body;
    if (!studentName || !email || !phone || !course || !marks) {
      return res.status(400).json({ success: false, message: 'Missing required admission fields' });
    }

    if (isDatabaseMock()) {
      const newAdm = {
        _id: 'adm_' + Date.now(),
        applicationNo: 'ADM-' + Math.floor(100000 + Math.random() * 900000),
        studentName,
        email,
        phone,
        course,
        marks: parseFloat(marks),
        status: 'Pending',
        appliedDate: new Date().toISOString(),
        category: category || 'General',
        address: address || '',
        remarks: 'Application submitted via Online Portal.'
      };
      mockAdmissions.unshift(newAdm);
      return res.status(201).json({ success: true, admission: newAdm, message: 'Application submitted successfully!' });
    }

    const admission = await Admission.create({
      studentName,
      email,
      phone,
      course,
      marks: parseFloat(marks),
      category: category || 'General',
      address: address || ''
    });

    res.status(201).json({ success: true, admission, message: 'Application submitted successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update admission status (Admin only)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const { id } = req.params;

    if (isDatabaseMock()) {
      const admIndex = mockAdmissions.findIndex(a => a._id === id);
      if (admIndex !== -1) {
        mockAdmissions[admIndex].status = status || mockAdmissions[admIndex].status;
        mockAdmissions[admIndex].remarks = remarks || mockAdmissions[admIndex].remarks;
        return res.json({ success: true, admission: mockAdmissions[admIndex] });
      }
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    const admission = await Admission.findByIdAndUpdate(
      id,
      { status, remarks },
      { new: true }
    );
    res.json({ success: true, admission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
