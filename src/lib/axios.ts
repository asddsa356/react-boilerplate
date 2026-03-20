import axios, { type InternalAxiosRequestConfig, type AxiosError } from 'axios';
import { env } from '@/config/env';
import { STORAGE_KEYS } from '@/config/constants';

/**
 * Pre-configured Axios instance with interceptors.
 *
 * Why Axios over fetch:
 * - Built-in interceptors for auth token injection
 * - Automatic JSON transforms
 * - Request cancellation
 * - Better error handling with typed responses
 */
export const apiClient = axios.create({
  baseURL: env.VITE_API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — inject auth token into every request
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// Response interceptor — handle 401 globally
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear auth state and redirect
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);

      // Only redirect if not already on auth page (prevent loops)
      if (!window.location.pathname.startsWith('/auth')) {
        window.location.href = '/auth/login';
      }
    }

    return Promise.reject(error);
  },
);
