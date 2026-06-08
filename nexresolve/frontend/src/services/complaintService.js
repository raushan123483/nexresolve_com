import api from './api';

export const complaintService = {
  create: (data) => api.post('/complaints', data),
  getMyComplaints: (params) => api.get('/complaints/my', { params }),
  getById: (id) => api.get(`/complaints/${id}`),
  getAll: (params) => api.get('/complaints', { params }),
  updateStatus: (id, data) => api.put(`/complaints/${id}/status`, data),
  delete: (id) => api.delete(`/complaints/${id}`),
  getAnalytics: () => api.get('/complaints/analytics'),
};