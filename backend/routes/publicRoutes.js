import express from 'express';
import mongoose from 'mongoose';
import { Inquiry } from '../models/Inquiry.js';
import { Notice } from '../models/Notice.js';
import { Activity } from '../models/Activity.js';
import { Settings } from '../models/Settings.js';

const router = express.Router();

router.get('/health', (_req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    ok: true,
    database: states[mongoose.connection.readyState] || 'unknown',
    timestamp: new Date().toISOString(),
  });
});

router.get('/public/home', async (_req, res) => {
  try {
    const [settings, notices, activities] = await Promise.all([
      Settings.findOne({ key: 'primary' }).lean(),
      Notice.find({ isActive: true }).sort({ isPinned: -1, createdAt: -1 }).lean(),
      Activity.find({ isFeatured: true }).sort({ createdAt: -1 }).lean(),
    ]);

    res.json({
      settings: settings || {},
      notices,
      activities,
    });
  } catch (err) {
    console.error('GET /public/home failed:', err.message);
    res.status(500).json({ error: 'Unable to load school information.' });
  }
});

router.post('/public/inquiries', async (req, res) => {
  try {
    const { studentName, parentName, phone, grade, branch, village, notes } = req.body || {};

    if (!studentName || !parentName || !phone || !grade) {
      return res.status(400).json({
        error: 'Student name, parent name, phone number, and grade are required.',
      });
    }

    const inquiry = await Inquiry.create({
      studentName: String(studentName).trim(),
      parentName: String(parentName).trim(),
      phone: String(phone).trim(),
      grade: String(grade).trim(),
      branch: branch
        ? String(branch).trim()
        : 'M.S. Academy — Musaila Khurd (Mother Branch)',
      village: village ? String(village).trim() : '',
      notes: notes ? String(notes).trim() : '',
    });

    return res.status(201).json({
      message: 'Admission inquiry submitted successfully.',
      inquiry,
    });
  } catch (err) {
    console.error('POST /public/inquiries failed:', err.message);
    return res.status(500).json({ error: 'Failed to submit admission inquiry.' });
  }
});

export default router;
