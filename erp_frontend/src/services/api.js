import { mockApi } from './mockBackend';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const TOKEN_KEY = 'erpsystems_token';

// If deployed to production (Vercel) without VITE_API_URL, run directly in synchronized dummy mode
const USE_DUMMY_ONLY = import.meta.env.PROD && !API_BASE;

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function isDummySession() {
  const token = getToken();
  return USE_DUMMY_ONLY || (token && token.startsWith('mock-token:'));
}

async function request(path, options = {}, fallbackFn = null) {
  const token = getToken();

  if (USE_DUMMY_ONLY || (token && token.startsWith('mock-token:'))) {
    if (fallbackFn) return fallbackFn(token);
  }

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    if (fallbackFn) return fallbackFn(token);
    throw new Error(
      'Tidak dapat terhubung ke server backend. Pastikan backend FastAPI berjalan.'
    );
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json') && response.status !== 204) {
    if (fallbackFn) return fallbackFn(token);
  }

  if (response.status >= 500 && fallbackFn) {
    return fallbackFn(token);
  }

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.detail || `Permintaan gagal (${response.status})`;
    throw new Error(message);
  }

  return data;
}

export const api = {
  login: (email, password) =>
    request(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      },
      () => mockApi.login(email, password)
    ),

  getMe: () => request('/api/auth/me', {}, (t) => mockApi.getMe(t)),

  getDashboardSummary: () =>
    request('/api/dashboard/summary', {}, (t) => mockApi.getDashboardSummary(t)),

  getEmployees: () =>
    request('/api/employees', {}, (t) => mockApi.getEmployees(t)),

  createEmployee: (payload) =>
    request(
      '/api/employees',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      (t) => mockApi.createEmployee(t, payload)
    ),

  deleteEmployee: (id) =>
    request(
      `/api/employees/${id}`,
      {
        method: 'DELETE',
      },
      (t) => mockApi.deleteEmployee(t, id)
    ),

  getReports: (params = {}) => {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '' && v !== 'all') {
        search.set(k, v);
      }
    });
    const qs = search.toString();
    return request(
      `/api/reports${qs ? `?${qs}` : ''}`,
      {},
      (t) => mockApi.getReports(t, params)
    );
  },

  getStaffStats: () =>
    request('/api/reports/staff-stats', {}, (t) => mockApi.getStaffStats(t)),

  createReport: (payload) =>
    request(
      '/api/reports',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      (t) => mockApi.createReport(t, payload)
    ),

  updateReport: (id, payload) =>
    request(
      `/api/reports/${id}`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
      (t) => mockApi.updateReport(t, id, payload)
    ),

  reviewReport: (id, payload) =>
    request(
      `/api/reports/${id}/review`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
      (t) => mockApi.reviewReport(t, id, payload)
    ),

  deleteReport: (id) =>
    request(
      `/api/reports/${id}`,
      {
        method: 'DELETE',
      },
      (t) => mockApi.deleteReport(t, id)
    ),
};
