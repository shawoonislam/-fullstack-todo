// Older versions kept the JWT in localStorage; remove any leftover copy
localStorage.removeItem('token');

// Auth lives in an httpOnly cookie the browser sends automatically.
// Called when the server says the session is invalid/expired.
let onUnauthorized = () => {};
export const setUnauthorizedHandler = (fn) => {
  onUnauthorized = fn;
};

async function request(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !url.startsWith('/api/auth/')) onUnauthorized();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

const post = (url, body) => request(url, { method: 'POST', body: JSON.stringify(body) });

export const authApi = {
  register: (name, email, password) => post('/api/auth/register', { name, email, password }),
  login: (email, password) => post('/api/auth/login', { email, password }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  me: () => request('/api/auth/me'),
};

const BASE = '/api/todos';

export const api = {
  getAll: () => request(BASE),
  create: (todo) => post(BASE, todo),
  update: (id, updates) =>
    request(`${BASE}/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  remove: (id) => request(`${BASE}/${id}`, { method: 'DELETE' }),
  reorder: (ids) => request(`${BASE}/reorder`, { method: 'PUT', body: JSON.stringify({ ids }) }),
  clearCompleted: () => request(`${BASE}/completed`, { method: 'DELETE' }),
};
