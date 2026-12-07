const TOKEN_KEY = 'token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

// Called when the server says our token is invalid/expired
let onUnauthorized = () => {};
export const setUnauthorizedHandler = (fn) => {
  onUnauthorized = fn;
};

async function request(url, options = {}) {
  const token = tokenStore.get();
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) onUnauthorized();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

const post = (url, body) => request(url, { method: 'POST', body: JSON.stringify(body) });

export const authApi = {
  register: (name, email, password) => post('/api/auth/register', { name, email, password }),
  login: (email, password) => post('/api/auth/login', { email, password }),
  me: () => request('/api/auth/me'),
};

const BASE = '/api/todos';

export const api = {
  getAll: () => request(BASE),
  create: (todo) => post(BASE, todo),
  update: (id, updates) =>
    request(`${BASE}/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  remove: (id) => request(`${BASE}/${id}`, { method: 'DELETE' }),
  clearCompleted: () => request(`${BASE}/completed`, { method: 'DELETE' }),
};
