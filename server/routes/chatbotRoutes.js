import express from 'express';

const router = express.Router();

// Knowledge Base for instant intelligent responses
const knowledgeBase = [
  {
    keywords: ['admission', 'apply', 'eligibility', 'form', 'entrance', 'cutoff', 'process'],
    response: "Admissions for Academic Session 2026-27 are currently OPEN! You can apply directly through our Online Admission Portal under the Admissions menu. Minimum eligibility for B.Tech is 60% in PCM (Class 12th). Last date to submit applications is August 25, 2026."
  },
  {
    keywords: ['fee', 'tuition', 'payment', 'due date', 'cost', 'installment', 'receipt', 'charge'],
    response: "B.Tech tuition fee is ₹45,000 per semester plus ₹3,000 examination fee and ₹2,000 library fee (Total: ₹50,000/sem). Due date for Autumn Semester fee is September 30, 2026. Online payments can be tracked in your Student Dashboard."
  },
  {
    keywords: ['syllabus', 'subject', 'course', 'curriculum', 'credits', 'semester', 'module', 'exam'],
    response: "Complete syllabus and semester-wise course outlines for Computer Science, IT, ECE, and Mechanical Engineering are available under the 'Syllabus' tab. B.Tech CS courses include Data Structures, DBMS, Web Dev, AI/ML, and Computer Networks."
  },
  {
    keywords: ['contact', 'phone', 'email', 'address', 'location', 'office', 'helpline', 'dean'],
    response: "Government College Administrative Block, University Campus Rd. Helpline: +91 (011) 2765-4321 | Email: support@college.edu. Office hours: Mon - Sat, 9:00 AM to 5:00 PM."
  },
  {
    keywords: ['admin', 'login', 'portal', 'dashboard', 'status', 'approve', 'account'],
    response: "The Admin Portal enables administration staff to verify student admissions, manage fee records, publish notice board updates, and maintain course syllabi. Use the Login button in the top menu to access your account."
  },
  {
    keywords: ['hostel', 'facility', 'library', 'canteen', 'sports', 'wifi', 'campus'],
    response: "Our campus features separate Boy & Girl Hostels with 24/7 Wi-Fi, high-speed Central Digital Library with over 50,000 books, modern sports complex, cafeteria, and student innovation labs."
  }
];

router.post('/query', (req, res) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ success: false, reply: 'Please provide a valid query message.' });
    }

    const query = message.toLowerCase().trim();

    // Match keywords
    let bestMatch = null;
    let maxMatchCount = 0;

    for (const item of knowledgeBase) {
      let count = 0;
      for (const kw of item.keywords) {
        if (query.includes(kw)) {
          count++;
        }
      }
      if (count > maxMatchCount) {
        maxMatchCount = count;
        bestMatch = item.response;
      }
    }

    if (!bestMatch) {
      bestMatch = `Thank you for reaching out to the College Assistant! I can help you with Admission procedures, Fee structures, Syllabus details, Notices, and Contact Information. Please ask something like "How to apply for admission?", "What is the tuition fee?", or "Show CSE syllabus".`;
    }

    res.json({
      success: true,
      query: message,
      reply: bestMatch,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ success: false, reply: 'An internal error occurred while processing your request.' });
  }
});

export default router;
