import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    category: { type: String, required: true, trim: true, maxlength: 80 },
    description: { type: String, required: true, trim: true, maxlength: 600 },
    videoUrl: { type: String, default: '', trim: true, maxlength: 300 },
    isFeatured: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Activity = mongoose.model('Activity', activitySchema);
