import axios from 'axios';
import { clearStoredToken, getStoredToken } from '../constants/storage';

/**
 * Axios instance for the REST API.
 * In development, Vite proxies `/api` → backend (see vite.config.js).
 * Set `VITE_API_URL` (e.g. `http://localhost:5000/api`) when not using the proxy.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL?.trim() || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 25_000,
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = String(error.config?.url || '');

    const isAuthEntry =
      url.includes('/auth/login') || url.includes('/auth/register');

    if (status === 401 && !isAuthEntry) {
      clearStoredToken();
      const path = window.location.pathname;
      if (!path.startsWith('/login') && !path.startsWith('/signup')) {
        window.location.assign('/login');
      }
    }

    if (status === 403) {
      const path = window.location.pathname;
      if (!path.startsWith('/unauthorized')) {
        window.location.assign('/unauthorized');
      }
    }

    return Promise.reject(error);
  },
);

export default api;
