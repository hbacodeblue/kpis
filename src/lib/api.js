const API_BASE = import.meta.env.VITE_API_URL || 'https://api.workhub.codeblue.agency'

export async function apiLogin({ email, password }) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.success === false) {
    const message = data?.message || 'Login failed'
    const errors = data?.errors
    throw Object.assign(new Error(message), { errors, status: res.status })
  }
  return data // { success, message, user, token }
}

export function setAuthToken(token) {
  localStorage.setItem('auth_token', token)
}

export function getAuthToken() {
  return localStorage.getItem('auth_token')
}

export function clearAuthToken() {
  localStorage.removeItem('auth_token')
}

export function setAuthUser(user) {
  localStorage.setItem('auth_user', JSON.stringify(user || null))
}

export function getAuthUser() {
  const raw = localStorage.getItem('auth_user')
  if (!raw) return null
  try { return JSON.parse(raw) } catch { return null }
}

export function clearAuthUser() {
  localStorage.removeItem('auth_user')
}

export async function authFetch(path, options = {}) {
  const token = getAuthToken()
  const headers = new Headers(options.headers || {})
  if (token) headers.set('Authorization', `Bearer ${token}`)
  headers.set('Content-Type', headers.get('Content-Type') || 'application/json')
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  return res
}


