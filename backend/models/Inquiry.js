import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true, trim: true, maxlength: 100 },
    parentName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 24 },
    grade: { type: String, required: true, trim: true, maxlength: 100 },
    branch: {
      type: String,
      default: 'M.S. Academy — Musaila Khurd (Mother Branch)',
      trim: true,
      maxlength: 120,
    },
    village: { type: String, default: '', trim: true, maxlength: 120 },
    notes: { type: String, default: '', trim: true, maxlength: 1000 },
    status: {
      type: String,
      enum: ['new', 'contacted', 'enrolled', 'archived'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model('Inquiry', inquirySchema);
