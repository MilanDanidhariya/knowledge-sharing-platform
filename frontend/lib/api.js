const isServer = typeof window === 'undefined';
const BASE_URL = (isServer ? process.env.INTERNAL_API_BASE : process.env.NEXT_PUBLIC_API_BASE) || 'http://localhost:4000';

export async function apiFetch(path, { method = 'GET', body, headers = {}, cookie } = {}) {
  const url = `${BASE_URL}${path}`;
  const isJson = body && typeof body === 'object' && !(body instanceof FormData);
  const res = await fetch(url, {
    method,
    headers: {
      ...(isJson ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: isJson ? JSON.stringify(body) : body,
    credentials: 'include',
    ...(cookie ? { headers: { ...(isJson ? { 'Content-Type': 'application/json' } : {}), ...headers, cookie } } : {}),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Request failed');
  }
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return res.json();
  return res.text();
}

export function getCookieFromReq(req) {
  return req?.headers?.cookie || '';
}


