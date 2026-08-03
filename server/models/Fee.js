import mongoose from 'mongoose';

const feeSchema = new mongoose.Schema({
  feeCode: { type: String, required: true, unique: true, default: () => 'FEE-' + Math.floor(1000 + Math.random() * 9000) },
  course: { type: String, required: true },
  tuitionFee: { type: Number, required: true },
  examFee: { type: Number, required: true },
  libraryFee: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  dueDate: { type: String, default: '2026-09-30' },
  academicYear: { type: String, default: '2026-2027' }
});

export default mongoose.models.Fee || mongoose.model('Fee', feeSchema);
