import express from 'express';
import Syllabus from '../models/Syllabus.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { isDatabaseMock } from '../config/db.js';

const router = express.Router();

let mockSyllabi = [
  {
    _id: 'syl_1',
    courseCode: 'CS101',
    courseName: 'Data Structures & Algorithms',
    department: 'Computer Science & Engineering',
    semester: 3,
    credits: 4,
    topics: ['Arrays & Linked Lists', 'Trees & Graphs', 'Sorting & Searching', 'Dynamic Programming'],
    pdfLink: '#'
  },
  {
    _id: 'syl_2',
    courseCode: 'CS102',
    courseName: 'Database Management Systems',
    department: 'Computer Science & Engineering',
    semester: 4,
    credits: 4,
    topics: ['Relational Algebra', 'SQL Queries & Indexing', 'Normalization (1NF-3NF)', 'Transaction & Concurrency'],
    pdfLink: '#'
  },
  {
    _id: 'syl_3',
    courseCode: 'EC201',
    courseName: 'Digital Signal Processing',
    department: 'Electronics & Communication',
    semester: 5,
    credits: 4,
    topics: ['Discrete Fourier Transform', 'Z-Transform', 'FIR & IIR Filter Design', 'Spectral Analysis'],
    pdfLink: '#'
  },
  {
    _id: 'syl_4',
    courseCode: 'ME301',
    courseName: 'Thermodynamics & Heat Transfer',
    department: 'Mechanical Engineering',
    semester: 3,
    credits: 4,
    topics: ['Laws of Thermodynamics', 'Carnot Cycle', 'Conduction & Convection', 'Heat Exchangers'],
    pdfLink: '#'
  }
];

// Get all syllabi (Filterable by department/semester)
router.get('/', async (req, res) => {
  try {
    const { department, semester } = req.query;

    if (isDatabaseMock()) {
      let filtered = [...mockSyllabi];
      if (department) {
        filtered = filtered.filter(s => s.department.toLowerCase().includes(department.toLowerCase()));
      }
      if (semester) {
        filtered = filtered.filter(s => s.semester === parseInt(semester));
      }
      return res.json({ success: true, syllabus: filtered });
    }

    const query = {};
    if (department) query.department = new RegExp(department, 'i');
    if (semester) query.semester = parseInt(semester);

    const syllabus = await Syllabus.find(query).sort({ semester: 1, courseCode: 1 });
    res.json({ success: true, syllabus });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create new course syllabus (Admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { courseCode, courseName, department, semester, credits, topics, pdfLink } = req.body;
    if (!courseCode || !courseName || !department || !semester) {
      return res.status(400).json({ success: false, message: 'Please provide all required course details' });
    }

    if (isDatabaseMock()) {
      const newSyl = {
        _id: 'syl_' + Date.now(),
        courseCode,
        courseName,
        department,
        semester: parseInt(semester),
        credits: parseInt(credits) || 4,
        topics: Array.isArray(topics) ? topics : topics ? topics.split(',') : [],
        pdfLink: pdfLink || '#'
      };
      mockSyllabi.push(newSyl);
      return res.status(201).json({ success: true, syllabus: newSyl, message: 'Syllabus added successfully' });
    }

    const syllabus = await Syllabus.create({
      courseCode,
      courseName,
      department,
      semester: parseInt(semester),
      credits: parseInt(credits) || 4,
      topics: Array.isArray(topics) ? topics : topics ? topics.split(',') : [],
      pdfLink
    });

    res.status(201).json({ success: true, syllabus, message: 'Syllabus added successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
