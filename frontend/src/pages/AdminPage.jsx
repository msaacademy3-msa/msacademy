import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  LogOut,
  ArrowLeft,
  Users,
  Bell,
  CalendarHeart,
  Settings,
  Trash2,
  Plus,
  CheckCircle2,
  Database,
  RefreshCw,
  Pin,
} from 'lucide-react';
import { api, getAdminToken, setAdminToken } from '../lib/api';
import { SCHOOL_INFO } from '../data/school';

const TABS = [
  { id: 'inquiries', label: 'Admission Inquiries', icon: Users },
  { id: 'notices', label: 'Notices & Ticker', icon: Bell },
  { id: 'activities', label: 'Campus Activities', icon: CalendarHeart },
  { id: 'settings', label: 'School Settings', icon: Settings },
];

const STATUS_BADGE = {
  new: 'bg-amber-100 text-amber-800 border-amber-300',
  contacted: 'bg-blue-100 text-blue-800 border-blue-300',
  enrolled: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  archived: 'bg-slate-100 text-slate-600 border-slate-300',
};

export function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('inquiries');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');
  const [dbHealth, setDbHealth] = useState('checking');
  const [dashboard, setDashboard] = useState({
    stats: {
      totalInquiries: 0,
      newInquiries: 0,
      enrolledCount: 0,
      activeNotices: 0,
      totalActivities: 0,
    },
    inquiries: [],
    notices: [],
    activities: [],
    settings: {},
  });

  const [inquiryFilter, setInquiryFilter] = useState('all');
  const [noticeForm, setNoticeForm] = useState({
    title: '',
    description: '',
    category: 'Admissions',
    isPinned: false,
  });
  const [activityForm, setActivityForm] = useState({
    title: '',
    category: 'Student Talent',
    description: '',
    videoUrl: '',
  });
  const [settingsForm, setSettingsForm] = useState({});

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const [healthRes, dashRes] = await Promise.all([
        api.getHealth().catch(() => ({ database: 'offline' })),
        api.getDashboard(),
      ]);
      setDbHealth(healthRes.database || 'connected');
      setDashboard(dashRes);
      setSettingsForm(dashRes.settings || {});
    } catch (err) {
      if (err.status === 401) {
        setAdminToken('');
        setIsAuthed(false);
      } else {
        showToast(err.message || 'Could not load dashboard.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setAuthChecked(true);
      return;
    }
    api
      .verifyAdmin()
      .then(() => {
        setIsAuthed(true);
        loadDashboard();
      })
      .catch(() => {
        setAdminToken('');
      })
      .finally(() => setAuthChecked(true));
  }, [loadDashboard]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await api.adminLogin(username, password);
      setAdminToken(res.token);
      setIsAuthed(true);
      setPassword('');
      await loadDashboard();
    } catch (err) {
      setLoginError(err.message || 'Login failed');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setAdminToken('');
    setIsAuthed(false);
  };

  const handleStatusChange = async (id, status) => {
    await api.updateInquiryStatus(id, status);
    showToast('Inquiry status updated.');
    loadDashboard();
  };

  const handleDeleteInquiry = async (id) => {
    await api.deleteInquiry(id);
    showToast('Inquiry deleted.');
    loadDashboard();
  };

  const handleAddNotice = async (e) => {
    e.preventDefault();
    await api.createNotice({ ...noticeForm, isActive: true });
    setNoticeForm({ title: '', description: '', category: 'Admissions', isPinned: false });
    showToast('Notice published to MongoDB.');
    loadDashboard();
  };

  const handleToggleNotice = async (notice, field) => {
    await api.updateNotice(notice._id, { [field]: !notice[field] });
    showToast('Notice updated.');
    loadDashboard();
  };

  const handleDeleteNotice = async (id) => {
    await api.deleteNotice(id);
    showToast('Notice removed.');
    loadDashboard();
  };

  const handleAddActivity = async (e) => {
    e.preventDefault();
    await api.createActivity({ ...activityForm, isFeatured: true });
    setActivityForm({ title: '', category: 'Student Talent', description: '', videoUrl: '' });
    showToast('Activity added.');
    loadDashboard();
  };

  const handleDeleteActivity = async (id) => {
    await api.deleteActivity(id);
    showToast('Activity deleted.');
    loadDashboard();
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    await api.updateSettings(settingsForm);
    showToast('School settings saved to MongoDB.');
    loadDashboard();
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-academy-indigoDeep text-white">
        <p className="text-sm font-semibold tracking-wider text-academy-goldLight">
          Loading M.S. Academy Admin Portal...
        </p>
      </div>
    );
  }

  if (!isAuthed) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-academy-indigoDeep px-4 py-12 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(245,183,0,0.18),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(14,138,70,0.22),transparent_45%)]" />

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-white p-8 text-academy-ink shadow-crest"
        >
          <div className="mb-6 flex items-center gap-3.5 border-b border-academy-slateLight pb-4">
            <img
              src={SCHOOL_INFO.images.logo}
              alt="M.S. Academy Crest"
              className="h-14 w-14 rounded-2xl border-2 border-academy-gold object-cover"
            />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-academy-indigo/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-academy-indigo">
                <ShieldCheck className="h-3 w-3" /> MongoDB Admin Portal
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold text-academy-indigo">
                M.S. Academy Admin
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-user"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
              >
                Username
              </label>
              <input
                id="admin-user"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-academy-indigo"
              >
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo focus:ring-2 focus:ring-academy-indigo/15"
              />
            </div>

            {loginError && (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-academy-crimson">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-academy-indigo py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-academy-indigoSoft disabled:opacity-60"
            >
              {loggingIn ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-academy-slateLight pt-4 text-xs font-bold uppercase text-academy-slate">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-bold text-academy-indigo hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to School Website
            </Link>
            <span>MongoDB Atlas Ready</span>
          </div>
          <div className="mt-4 rounded-2xl border-2 border-academy-indigo/30 bg-academy-parchment px-4 py-2.5 text-center text-[11px] font-bold uppercase text-academy-indigo">
            <p>DEVELOPED BY ER NAMISH SRIVASTAVA</p>
            <a
              href="mailto:SNAMISH44@GMAIL.COM"
              className="mt-0.5 block text-academy-crimson underline underline-offset-2"
            >
              SNAMISH44@GMAIL.COM
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  const filteredInquiries =
    inquiryFilter === 'all'
      ? dashboard.inquiries
      : dashboard.inquiries.filter((i) => i.status === inquiryFilter);

  return (
    <div className="min-h-screen bg-academy-alabaster text-academy-ink">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 border-b border-academy-indigo/10 bg-academy-indigoDeep text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={SCHOOL_INFO.images.logo}
              alt="M.S. Academy"
              className="h-10 w-10 rounded-xl border border-academy-gold bg-white object-cover"
            />
            <div>
              <h1 className="font-display text-xl font-bold leading-none text-white sm:text-2xl">
                M.S. Academy Admin Panel
              </h1>
              <div className="mt-1 flex items-center gap-2 text-[11px] text-white/75">
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <Database className="h-3 w-3" />
                  MongoDB: {dbHealth}
                </span>
                <span>•</span>
                <span>Musaila Khurd, Deoria</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadDashboard}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-academy-gold/40 bg-academy-gold/15 px-3.5 py-2 text-xs font-semibold text-academy-goldLight hover:bg-academy-gold/25"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-academy-crimson px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Toast feedback */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-2xl bg-academy-emerald px-4 py-3 text-sm font-bold text-white shadow-xl"
            >
              <CheckCircle2 className="h-4 w-4" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: 'Total Inquiries',
              value: dashboard.stats.totalInquiries,
              accent: 'border-academy-indigo',
            },
            {
              label: 'New Inquiries',
              value: dashboard.stats.newInquiries,
              accent: 'border-academy-gold',
            },
            {
              label: 'Active Notices',
              value: dashboard.stats.activeNotices,
              accent: 'border-academy-emerald',
            },
            {
              label: 'Campus Activities',
              value: dashboard.stats.totalActivities,
              accent: 'border-academy-crimson',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className={`rounded-2xl border-l-4 ${kpi.accent} bg-white p-5 shadow-glass`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-academy-slate">
                {kpi.label}
              </p>
              <p className="mt-1 font-display text-3xl font-bold text-academy-indigo">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 rounded-2xl border border-academy-slateLight bg-white p-2 shadow-sm">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                  active ? 'text-white' : 'text-academy-slate hover:text-academy-indigo'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="admin-active-tab"
                    className="absolute inset-0 rounded-xl bg-academy-indigo"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'inquiries' && (
            <div className="rounded-3xl border border-academy-indigo/10 bg-white p-6 shadow-glass">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-academy-indigo">
                  Student Admission Inquiries
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {['all', 'new', 'contacted', 'enrolled', 'archived'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setInquiryFilter(st)}
                      className={`rounded-full px-3 py-1 text-xs font-bold capitalize transition-colors ${
                        inquiryFilter === st
                          ? 'bg-academy-indigo text-white'
                          : 'bg-academy-alabaster text-academy-slate hover:bg-academy-parchment'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {filteredInquiries.length === 0 ? (
                <p className="rounded-2xl bg-academy-alabaster p-8 text-center text-sm text-academy-slate">
                  No admission inquiries found for this filter yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-academy-slateLight text-xs uppercase tracking-wider text-academy-slate">
                        <th className="py-3 pr-4">Student &amp; Parent</th>
                        <th className="py-3 pr-4">Phone &amp; Village</th>
                        <th className="py-3 pr-4">Branch &amp; Wing</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-academy-slateLight/60">
                      {filteredInquiries.map((inq) => (
                        <tr key={inq._id} className="hover:bg-academy-parchment/50">
                          <td className="py-3.5 pr-4">
                            <p className="font-bold text-academy-indigo">{inq.studentName}</p>
                            <p className="text-xs text-academy-slate">
                              Parent: {inq.parentName}
                            </p>
                            {inq.notes && (
                              <p className="mt-1 text-xs italic text-academy-slate">
                                &ldquo;{inq.notes}&rdquo;
                              </p>
                            )}
                          </td>
                          <td className="py-3.5 pr-4">
                            <p className="font-semibold text-academy-ink">{inq.phone}</p>
                            <p className="text-xs text-academy-slate">
                              {inq.village || 'Not specified'}
                            </p>
                          </td>
                          <td className="py-3.5 pr-4 text-xs font-semibold text-academy-ink">
                            <span className="block font-bold text-academy-indigo">
                              {inq.branch || 'M.S. Academy — Musaila Khurd (Mother Branch)'}
                            </span>
                            <span className="mt-0.5 block text-academy-slate">{inq.grade}</span>
                          </td>
                          <td className="py-3.5 pr-4">
                            <select
                              value={inq.status}
                              onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                              className={`rounded-full border px-3 py-1 text-xs font-bold capitalize outline-none ${
                                STATUS_BADGE[inq.status] || STATUS_BADGE.new
                              }`}
                            >
                              <option value="new">new</option>
                              <option value="contacted">contacted</option>
                              <option value="enrolled">enrolled</option>
                              <option value="archived">archived</option>
                            </select>
                          </td>
                          <td className="py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteInquiry(inq._id)}
                              aria-label="Delete inquiry"
                              className="rounded-lg p-2 text-academy-crimson hover:bg-rose-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'notices' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleAddNotice}
                className="space-y-4 rounded-3xl border border-academy-indigo/10 bg-white p-6 shadow-glass lg:col-span-5"
              >
                <h2 className="font-display text-2xl font-bold text-academy-indigo">
                  Publish New Notice
                </h2>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Notice Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={noticeForm.title}
                    onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                    placeholder="e.g. Summer Timing Change Notice"
                    className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Category
                  </label>
                  <select
                    value={noticeForm.category}
                    onChange={(e) =>
                      setNoticeForm({ ...noticeForm, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                  >
                    <option value="Admissions">Admissions</option>
                    <option value="Academic">Academic</option>
                    <option value="Event">Event</option>
                    <option value="Holiday">Holiday</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Details
                  </label>
                  <textarea
                    rows={3}
                    value={noticeForm.description}
                    onChange={(e) =>
                      setNoticeForm({ ...noticeForm, description: e.target.value })
                    }
                    placeholder="Short circular details..."
                    className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm font-semibold text-academy-ink">
                  <input
                    type="checkbox"
                    checked={noticeForm.isPinned}
                    onChange={(e) =>
                      setNoticeForm({ ...noticeForm, isPinned: e.target.checked })
                    }
                    className="h-4 w-4 accent-academy-indigo"
                  />
                  Pin to top of Notice Board
                </label>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-academy-indigo py-3 text-sm font-bold text-white hover:bg-academy-indigoSoft"
                >
                  <Plus className="h-4 w-4 text-academy-gold" />
                  Publish Notice
                </button>
              </form>

              <div className="space-y-3 lg:col-span-7">
                {dashboard.notices.map((n) => (
                  <div
                    key={n._id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-academy-indigo/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-academy-parchment px-2.5 py-0.5 text-[11px] font-bold uppercase text-academy-indigo">
                          {n.category}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            n.isActive
                              ? 'bg-emerald-100 text-academy-emerald'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {n.isActive ? 'Live on Site' : 'Hidden'}
                        </span>
                      </div>
                      <h3 className="mt-2 font-bold text-academy-indigo">{n.title}</h3>
                      {n.description && (
                        <p className="mt-1 text-xs text-academy-slate">{n.description}</p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleNotice(n, 'isPinned')}
                        title="Toggle pin"
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                          n.isPinned
                            ? 'border-academy-gold bg-amber-50 text-amber-800'
                            : 'border-academy-slateLight text-academy-slate'
                        }`}
                      >
                        <Pin className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleNotice(n, 'isActive')}
                        className="rounded-lg border border-academy-slateLight px-3 py-1.5 text-xs font-semibold text-academy-indigo hover:bg-academy-parchment"
                      >
                        {n.isActive ? 'Hide' : 'Show'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteNotice(n._id)}
                        aria-label="Delete notice"
                        className="rounded-lg p-2 text-academy-crimson hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleAddActivity}
                className="space-y-4 rounded-3xl border border-academy-indigo/10 bg-white p-6 shadow-glass lg:col-span-5"
              >
                <h2 className="font-display text-2xl font-bold text-academy-indigo">
                  Add Campus Activity
                </h2>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Activity Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={activityForm.title}
                    onChange={(e) =>
                      setActivityForm({ ...activityForm, title: e.target.value })
                    }
                    placeholder="e.g. Annual Sports Meet"
                    className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={activityForm.category}
                    onChange={(e) =>
                      setActivityForm({ ...activityForm, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={activityForm.description}
                    onChange={(e) =>
                      setActivityForm({ ...activityForm, description: e.target.value })
                    }
                    placeholder="Brief description of the event..."
                    className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    YouTube / Instagram Link
                  </label>
                  <input
                    type="url"
                    value={activityForm.videoUrl}
                    onChange={(e) =>
                      setActivityForm({ ...activityForm, videoUrl: e.target.value })
                    }
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-academy-indigo py-3 text-sm font-bold text-white hover:bg-academy-indigoSoft"
                >
                  <Plus className="h-4 w-4 text-academy-gold" />
                  Add Activity
                </button>
              </form>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {dashboard.activities.map((act) => (
                  <div
                    key={act._id}
                    className="flex flex-col justify-between rounded-2xl border border-academy-indigo/10 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <span className="rounded-full bg-academy-parchment px-2.5 py-0.5 text-[11px] font-bold uppercase text-academy-indigo">
                        {act.category}
                      </span>
                      <h3 className="mt-2 font-bold text-academy-indigo">{act.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-academy-slate">
                        {act.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-academy-slateLight pt-3">
                      <span className="truncate text-[11px] text-academy-slate">
                        {act.videoUrl || 'No external link'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteActivity(act._id)}
                        className="rounded-lg p-1.5 text-academy-crimson hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="rounded-3xl border border-academy-indigo/10 bg-white p-6 shadow-glass sm:p-8"
            >
              <h2 className="font-display text-2xl font-bold text-academy-indigo">
                School Profile &amp; Contact Settings
              </h2>
              <p className="mt-1 text-sm text-academy-slate">
                Updates saved here immediately reflect on the public M.S. Academy website.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { key: 'schoolName', label: 'School Name' },
                  { key: 'motto', label: 'Motto' },
                  { key: 'curriculum', label: 'Curriculum Tag' },
                  { key: 'admissionBannerText', label: 'Hero Admission Banner' },
                  { key: 'email', label: 'Official Email' },
                  { key: 'phone', label: 'Campus Phone Number' },
                  { key: 'officeHours', label: 'Office Hours' },
                  { key: 'justdialRating', label: 'Justdial Rating' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                      {f.label}
                    </label>
                    <input
                      type="text"
                      value={settingsForm[f.key] || ''}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [f.key]: e.target.value })
                      }
                      className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-academy-indigo">
                  Full Campus Address
                </label>
                <input
                  type="text"
                  value={settingsForm.address || ''}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, address: e.target.value })
                  }
                  className="w-full rounded-xl border border-academy-slateLight px-3.5 py-2.5 text-sm outline-none focus:border-academy-indigo"
                />
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-academy-indigo px-7 py-3 text-sm font-bold text-white shadow-md hover:bg-academy-indigoSoft"
                >
                  Save School Settings
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
      <footer className="mt-8 border-t border-academy-indigo/10 bg-academy-indigoDeep px-4 py-5 text-center text-xs font-bold uppercase text-white">
        <div className="inline-flex flex-col items-center gap-1 rounded-2xl border-2 border-academy-gold bg-white/5 px-5 py-2.5 sm:flex-row sm:gap-3">
          <span className="text-academy-goldLight">
            DEVELOPED BY ER NAMISH SRIVASTAVA
          </span>
          <span className="hidden text-white/40 sm:inline">|</span>
          <a
            href="mailto:SNAMISH44@GMAIL.COM"
            className="text-white underline decoration-academy-gold/60 underline-offset-4 hover:text-academy-goldLight"
          >
            SNAMISH44@GMAIL.COM
          </a>
        </div>
      </footer>
    </div>
  );
}
