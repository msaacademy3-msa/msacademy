import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, default: '', trim: true, maxlength: 600 },
    category: {
      type: String,
      enum: ['Admissions', 'Academic', 'Event', 'Holiday', 'General'],
      default: 'General',
    },
    isActive: { type: Boolean, default: true },
    isPinned: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Notice = mongoose.model('Notice', noticeSchema);
