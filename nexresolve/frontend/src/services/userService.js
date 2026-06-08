import api from './api';

export const userService = {
  getAll: (params) => api.get('/users', { params }),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
  getUserDashboard: () => api.get('/users/dashboard'),
  getAdminDashboard: () => api.get('/users/admin-dashboard'),
};