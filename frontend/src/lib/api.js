const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '') + '/api';

const TOKEN_STORAGE_KEY = 'msa_admin_token';

export function getAdminToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
}

export function setAdminToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (options.auth) {
    const token = getAdminToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getHomeData: () => request('/public/home'),
  submitInquiry: (payload) =>
    request('/public/inquiries', { method: 'POST', body: payload }),

  adminLogin: (username, password) =>
    request('/admin/login', { method: 'POST', body: { username, password } }),
  verifyAdmin: () => request('/admin/verify', { auth: true }),
  getDashboard: () => request('/admin/dashboard', { auth: true }),

  updateInquiryStatus: (id, status) =>
    request(`/admin/inquiries/${id}`, {
      method: 'PATCH',
      body: { status },
      auth: true,
    }),
  deleteInquiry: (id) =>
    request(`/admin/inquiries/${id}`, { method: 'DELETE', auth: true }),

  createNotice: (payload) =>
    request('/admin/notices', { method: 'POST', body: payload, auth: true }),
  updateNotice: (id, payload) =>
    request(`/admin/notices/${id}`, { method: 'PUT', body: payload, auth: true }),
  deleteNotice: (id) =>
    request(`/admin/notices/${id}`, { method: 'DELETE', auth: true }),

  createActivity: (payload) =>
    request('/admin/activities', { method: 'POST', body: payload, auth: true }),
  updateActivity: (id, payload) =>
    request(`/admin/activities/${id}`, { method: 'PUT', body: payload, auth: true }),
  deleteActivity: (id) =>
    request(`/admin/activities/${id}`, { method: 'DELETE', auth: true }),

  updateSettings: (payload) =>
    request('/admin/settings', { method: 'PUT', body: payload, auth: true }),
};
