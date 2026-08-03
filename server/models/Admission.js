import mongoose from 'mongoose';

const admissionSchema = new mongoose.Schema({
  applicationNo: { type: String, required: true, unique: true, default: () => 'ADM-' + Date.now().toString().slice(-6) },
  studentName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  course: { type: String, required: true },
  marks: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Under Review'], default: 'Pending' },
  appliedDate: { type: Date, default: Date.now },
  category: { type: String, default: 'General' },
  address: { type: String, default: '' },
  remarks: { type: String, default: 'Application received and registered in portal.' }
});

export default mongoose.models.Admission || mongoose.model('Admission', admissionSchema);
