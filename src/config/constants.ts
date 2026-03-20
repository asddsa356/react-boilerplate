/** Application-wide constants — single source of truth */

export const APP_NAME = 'React Enterprise Boilerplate';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  DASHBOARD: '/dashboard',
} as const;

export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  REFRESH_TOKEN: 'auth_refresh_token',
  THEME: 'app_theme',
} as const;

export const QUERY_KEYS = {
  USER: ['user'] as const,
  USERS: ['users'] as const,
} as const;

/** Default stale time for React Query — 5 minutes */
export const DEFAULT_STALE_TIME = 5 * 60 * 1000;

/** Pagination defaults */
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PER_PAGE: 20,
} as const;
