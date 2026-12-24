const BASE = 'http://localhost:4000/api';

export async function request(path, options = {}) {
  const handle = localStorage.getItem('handle');
  const res = await fetch(BASE + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(handle ? { 'x-user-handle': handle } : {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}