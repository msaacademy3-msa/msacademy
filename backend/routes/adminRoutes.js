import crypto from 'node:crypto';
import express from 'express';
import { Inquiry } from '../models/Inquiry.js';
import { Notice } from '../models/Notice.js';
import { Activity } from '../models/Activity.js';
import { Settings } from '../models/Settings.js';
import { requireAdmin, signAdminToken } from '../middleware/auth.js';

const router = express.Router();

function safeCompare(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
}

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;

  if (!expectedUser || !expectedPass) {
    return res.status(500).json({ error: 'Admin credentials are not configured on server.' });
  }

  if (!username || !password || !safeCompare(username, expectedUser) || !safeCompare(password, expectedPass)) {
    return res.status(401).json({ error: 'Invalid admin username or password.' });
  }

  const token = signAdminToken(expectedUser);
  return res.json({ token, username: expectedUser });
});

router.get('/verify', requireAdmin, (req, res) => {
  res.json({ ok: true, admin: req.admin });
});

router.get('/dashboard', requireAdmin, async (_req, res) => {
  try {
    const [inquiries, notices, activities, settings] = await Promise.all([
      Inquiry.find().sort({ createdAt: -1 }).lean(),
      Notice.find().sort({ isPinned: -1, createdAt: -1 }).lean(),
      Activity.find().sort({ createdAt: -1 }).lean(),
      Settings.findOne({ key: 'primary' }).lean(),
    ]);

    const stats = {
      totalInquiries: inquiries.length,
      newInquiries: inquiries.filter((i) => i.status === 'new').length,
      enrolledCount: inquiries.filter((i) => i.status === 'enrolled').length,
      activeNotices: notices.filter((n) => n.isActive).length,
      totalActivities: activities.length,
    };

    res.json({ stats, inquiries, notices, activities, settings });
  } catch (err) {
    console.error('GET /admin/dashboard failed:', err.message);
    res.status(500).json({ error: 'Failed to load dashboard data.' });
  }
});

// Inquiries management
router.patch('/inquiries/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body || {};
    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Inquiry not found.' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/inquiries/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Inquiry not found.' });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Notices CRUD
router.post('/notices', requireAdmin, async (req, res) => {
  try {
    const notice = await Notice.create(req.body);
    res.status(201).json(notice);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/notices/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await Notice.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Notice not found.' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/notices/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Notice.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Notice not found.' });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Activities CRUD
router.post('/activities', requireAdmin, async (req, res) => {
  try {
    const activity = await Activity.create(req.body);
    res.status(201).json(activity);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/activities/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await Activity.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Activity not found.' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/activities/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Activity.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Activity not found.' });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// School settings update
router.put('/settings', requireAdmin, async (req, res) => {
  try {
    const allowed = [
      'schoolName',
      'motto',
      'curriculum',
      'address',
      'email',
      'phone',
      'officeHours',
      'admissionBannerText',
      'justdialRating',
      'justdialUrl',
      'instagramUrl',
      'youtubeUrl',
      'facebookUrl',
    ];
    const updates = {};
    for (const field of allowed) {
      if (req.body && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const updated = await Settings.findOneAndUpdate(
      { key: 'primary' },
      { $set: updates },
      { new: true, upsert: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
