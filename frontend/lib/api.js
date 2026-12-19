const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const tokenStore = {
  get: () => (typeof window === 'undefined' ? null : localStorage.getItem('sa_token')),
  set: (t) => localStorage.setItem('sa_token', t),
  clear: () => localStorage.removeItem('sa_token'),
};

export class ApiError extends Error {
  constructor(message, status, errors) { super(message); this.status = status; this.errors = errors; }
}

export async function api(path, { method = 'GET', body, form, raw } = {}) {
  const headers = { Accept: 'application/json' };
  const t = tokenStore.get();
  if (t) headers.Authorization = `Bearer ${t}`;
  let payload;
  if (form) payload = form;
  else if (body) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  let res;
  try { res = await fetch(`${BASE}${path}`, { method, headers, body: payload }); }
  catch { throw new ApiError('Cannot reach the server. Is the API running?', 0); }
  if (raw) return res;
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const first = json.errors ? Object.values(json.errors)[0]?.[0] : null;
    throw new ApiError(first || json.message || 'Request failed', res.status, json.errors);
  }
  return json;
}

/** Opens an authenticated HTML document (invoice) in a new tab. */
export async function openDocument(path) {
  const res = await api(path, { raw: true });
  if (!res.ok) throw new ApiError('Could not load document', res.status);
  const url = URL.createObjectURL(await res.blob());
  window.open(url, '_blank');
}
