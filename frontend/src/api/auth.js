import apiClient from './client';

export async function registerUser({ username, email, password, role }) {
  const { data } = await apiClient.post('/api/auth/register', {
    username,
    email,
    password,
    role,
  });
  return data;
}

export async function loginUser({ email, password }) {
  const { data } = await apiClient.post('/api/auth/login', {
    email,
    password,
  });
  return data;
}

export async function getCurrentUser(token) {
  const { data } = await apiClient.get('/api/auth/me', token
    ? { headers: { Authorization: `Bearer ${token}` } }
    : undefined);
  return data;
}
