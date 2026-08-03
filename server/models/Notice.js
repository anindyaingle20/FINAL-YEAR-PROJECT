import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, enum: ['Admission', 'Exam', 'General', 'Academic', 'Fee'], default: 'General' },
  isImportant: { type: Boolean, default: false },
  postedDate: { type: Date, default: Date.now }
});

export default mongoose.models.Notice || mongoose.model('Notice', noticeSchema);
