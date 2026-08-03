import axios from 'axios';
import { LoginRequest, RegisterRequest, CreateTaskRequest, UpdateTaskRequest } from '../types';

const API_BASE = 'http://localhost:5043';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Redirect to login if token expires
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ── Auth ───────────────────────────────────────────────────
export const authApi = {
  register: (data: RegisterRequest) =>
    api.post('/api/auth/register', data),

  login: (data: LoginRequest) =>
    api.post('/api/auth/login', data),
};

// ── Tasks ──────────────────────────────────────────────────
export const tasksApi = {
  getAll: (status?: string, priority?: string) =>
    api.get('/api/tasks', { params: { status, priority } }),

  getById: (id: number) =>
    api.get(`/api/tasks/${id}`),

  create: (data: CreateTaskRequest) =>
    api.post('/api/tasks', data),

  update: (id: number, data: UpdateTaskRequest) =>
    api.put(`/api/tasks/${id}`, data),

  delete: (id: number) =>
    api.delete(`/api/tasks/${id}`),

  updateStatus: (id: number, status: string) =>
    api.patch(`/api/tasks/${id}/status`, { status }),
};