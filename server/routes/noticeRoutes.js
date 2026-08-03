import express from 'express';
import Notice from '../models/Notice.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { isDatabaseMock } from '../config/db.js';

const router = express.Router();

let mockNotices = [
  {
    _id: 'not_1',
    title: 'Admissions Open for Academic Year 2026-27',
    content: 'Online applications are invited for B.Tech, M.Tech, and MCA programs. Apply before August 25, 2026.',
    category: 'Admission',
    isImportant: true,
    postedDate: '2026-08-01T09:00:00Z'
  },
  {
    _id: 'not_2',
    title: 'Autumn Semester Fee Payment Deadline Notice',
    content: 'All enrolled students are required to clear semester tuition fees before Sept 30, 2026 to avoid late penalty.',
    category: 'Fee',
    isImportant: true,
    postedDate: '2026-07-25T11:20:00Z'
  },
  {
    _id: 'not_3',
    title: 'Revised Examination Syllabus Published for CSE 3rd Sem',
    content: 'Department of Computer Science has updated the syllabus for Data Structures. Download from Syllabus Portal.',
    category: 'Academic',
    isImportant: false,
    postedDate: '2026-07-20T16:45:00Z'
  },
  {
    _id: 'not_4',
    title: 'Annual Campus Placement Drive & Internship Fair',
    content: 'Top engineering recruiters visiting campus starting Sept 5th. Register at Training & Placement Office.',
    category: 'General',
    isImportant: false,
    postedDate: '2026-07-18T14:10:00Z'
  }
];

// Get all notices
router.get('/', async (req, res) => {
  try {
    if (isDatabaseMock()) {
      return res.json({ success: true, notices: mockNotices });
    }
    const notices = await Notice.find().sort({ postedDate: -1 });
    res.json({ success: true, notices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create notice (Admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, content, category, isImportant } = req.body;
    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required' });
    }

    if (isDatabaseMock()) {
      const newNotice = {
        _id: 'not_' + Date.now(),
        title,
        content,
        category: category || 'General',
        isImportant: Boolean(isImportant),
        postedDate: new Date().toISOString()
      };
      mockNotices.unshift(newNotice);
      return res.status(201).json({ success: true, notice: newNotice, message: 'Notice posted successfully' });
    }

    const notice = await Notice.create({
      title,
      content,
      category: category || 'General',
      isImportant: Boolean(isImportant)
    });

    res.status(201).json({ success: true, notice, message: 'Notice posted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete notice (Admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { id } = req.params;
    if (isDatabaseMock()) {
      mockNotices = mockNotices.filter(n => n._id !== id);
      return res.json({ success: true, message: 'Notice deleted successfully' });
    }

    await Notice.findByIdAndDelete(id);
    res.json({ success: true, message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
