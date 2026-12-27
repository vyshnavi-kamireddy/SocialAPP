const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function api(path, body) {
  const token = JSON.parse(localStorage.getItem('user') || 'null')?.token;
  const res = await fetch(`${BASE}/api${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) { localStorage.removeItem('user'); location.reload(); }
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
