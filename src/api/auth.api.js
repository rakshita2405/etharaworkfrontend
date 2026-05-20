import api from './client';

export async function loginRequest(payload) {
  const { data } = await api.post('/auth/login', payload);
  return data;
}

export async function signupRequest(payload) {
  const { name, email, password } = payload;
  const { data } = await api.post('/auth/register', { name, email, password });
  return data;
}

export async function fetchCurrentUser() {
  const { data } = await api.get('/auth/me');
  return data.user;
}

export async function adminPingRequest() {
  const { data } = await api.get('/auth/admin/ping');
  return data;
}
