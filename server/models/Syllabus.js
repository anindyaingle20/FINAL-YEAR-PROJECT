import mongoose from 'mongoose';

const syllabusSchema = new mongoose.Schema({
  courseCode: { type: String, required: true },
  courseName: { type: String, required: true },
  department: { type: String, required: true },
  semester: { type: Number, required: true },
  credits: { type: Number, default: 4 },
  topics: [{ type: String }],
  pdfLink: { type: String, default: '#' },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Syllabus || mongoose.model('Syllabus', syllabusSchema);
