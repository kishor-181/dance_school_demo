// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Development mode: Use localStorage fallback when backend is not available
export const USE_LOCALSTORAGE_FALLBACK = import.meta.env.VITE_USE_LOCALSTORAGE_FALLBACK === 'true' || false;

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_TOKEN: '/auth/verify',
    LOGOUT: '/auth/logout'
  },
  // User endpoints
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile'
  },
  // Admin endpoints
  ADMIN: {
    DASHBOARD_STATS: '/admin/dashboard/stats',
    CLASSES: '/admin/classes',
    EVENTS: '/admin/events',
    STAFF: '/admin/staff',
    REVIEWS: '/admin/reviews'
  },
  // Public endpoints
  PUBLIC: {
    CLASSES: '/classes',
    EVENTS: '/events',
    CONTACT: '/contact'
  }
};

