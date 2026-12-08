const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const TOKEN_KEY = 'erpsystems_token';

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

async function request(path, options = {}) {
  const token = getToken();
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
    throw new Error(
      'Tidak dapat terhubung ke server backend. Pastikan backend FastAPI berjalan di port 8000.'
    );
  }

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status >= 500 && !data?.detail) {
      throw new Error(
        'Server backend tidak merespons (port 8000). Pastikan uvicorn sudah dijalankan.'
      );
    }
    const message = data?.detail || `Permintaan gagal (${response.status})`;
    throw new Error(message);
  }

  return data;
}

export const api = {
  login: (email, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  getMe: () => request('/api/auth/me'),
  getDemoAccounts: () => request('/api/auth/demo-accounts'),

  getDashboardSummary: () => request('/api/dashboard/summary'),

  getEmployees: () => request('/api/employees'),
  createEmployee: (payload) =>
    request('/api/employees', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteEmployee: (id) =>
    request(`/api/employees/${id}`, {
      method: 'DELETE',
    }),

  getReports: (params = {}) => {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '' && v !== 'all') {
        search.set(k, v);
      }
    });
    const qs = search.toString();
    return request(`/api/reports${qs ? `?${qs}` : ''}`);
  },
  getStaffStats: () => request('/api/reports/staff-stats'),
  createReport: (payload) =>
    request('/api/reports', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateReport: (id, payload) =>
    request(`/api/reports/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  reviewReport: (id, payload) =>
    request(`/api/reports/${id}/review`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteReport: (id) =>
    request(`/api/reports/${id}`, {
      method: 'DELETE',
    }),
};
