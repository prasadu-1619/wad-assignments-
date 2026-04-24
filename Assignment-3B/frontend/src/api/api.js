import axios from 'axios';

// Base URL — uses Vite proxy so no CORS issues
const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercept 401 responses and log out
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Auth ─────────────────────────────────────────────────────
export const registerUser  = (data) => API.post('/register', data);
export const loginUser     = (data) => API.post('/login', data);

// ─── Users ────────────────────────────────────────────────────
export const getAllUsers    = ()     => API.get('/users');
export const getUserById   = (id)   => API.get(`/user/${id}`);
export const updateUser    = (id, data) => API.put(`/user/${id}`, data);
export const deleteUser    = (id)   => API.delete(`/user/${id}`);

export default API;
