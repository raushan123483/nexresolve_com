import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach token from storage on every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('nexresolve_token');

const publicRoutes = ['/auth/login', '/auth/register'];

const isPublicRoute = publicRoutes.some((route) =>
  config.url?.includes(route)
);

if (isPublicRoute) {
  delete config.headers.Authorization;
} else if (token) {
  config.headers.Authorization = `Bearer ${token}`;
}
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('nexresolve_token');
      delete api.defaults.headers.common['Authorization'];
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;