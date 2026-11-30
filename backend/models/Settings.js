import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'primary', unique: true },
    schoolName: { type: String, default: 'M.S. Academy' },
    motto: { type: String, default: 'Courage • Fortitude • Patience' },
    curriculum: { type: String, default: 'CBSE-Pattern English Medium School' },
    address: {
      type: String,
      default:
        'Musaila Khurd (Khukhundu), Padri Bazaar–Khukhundu Road, Deoria, Uttar Pradesh – 274401',
    },
    email: { type: String, default: 'businesswithmsa@gmail.com' },
    phone: { type: String, default: '' },
    officeHours: { type: String, default: 'Mon – Sat: 8:00 AM – 2:30 PM' },
    admissionBannerText: {
      type: String,
      default: 'Admissions Open for Nursery, L.K.G., U.K.G. & Classes I – XII',
    },
    justdialRating: { type: String, default: '4.9' },
    justdialUrl: { type: String, default: 'https://jsdl.in/DT-9966AAM6EQ2' },
    instagramUrl: { type: String, default: 'https://www.instagram.com/msacademyy/?hl=en' },
    youtubeUrl: { type: String, default: 'https://www.youtube.com/@msacademyschool' },
    facebookUrl: {
      type: String,
      default: 'https://www.facebook.com/M-S-Academy-232960910161682/',
    },
  },
  { timestamps: true }
);

export const Settings = mongoose.model('Settings', settingsSchema);
