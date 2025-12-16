import api from './api';
import { API_ENDPOINTS, USE_LOCALSTORAGE_FALLBACK } from '../config/api';

export const authService = {
  // Login user
  async login(email, password, role = 'user') {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, {
        email,
        password,
        role
      });
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      // Development fallback: Use localStorage when backend is not available
      if ((error.code === 'ERR_NETWORK' || error.message === 'Network Error' || error.code === 'ERR_CONNECTION_REFUSED') && USE_LOCALSTORAGE_FALLBACK) {
        console.warn('⚠️ Backend not available, using localStorage fallback (Development Mode)');
        
        // Check for admin credentials
        if (role === 'admin' && email === 'admin@dance.com' && password === 'admin123') {
          const adminUser = {
            id: 1,
            name: 'Admin',
            email: 'admin@dance.com',
            role: 'admin'
          };
          localStorage.setItem('token', 'dev-admin-token');
          localStorage.setItem('user', JSON.stringify(adminUser));
          return { token: 'dev-admin-token', user: adminUser };
        }
        
        // Check regular users
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
          const userDataForStorage = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: 'user'
          };
          localStorage.setItem('token', 'dev-token-' + user.id);
          localStorage.setItem('user', JSON.stringify(userDataForStorage));
          return { 
            token: 'dev-token-' + user.id,
            user: userDataForStorage 
          };
        }
        
        throw { message: 'Invalid email or password' };
      }
      
      // Handle different types of errors
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || error.code === 'ERR_CONNECTION_REFUSED') {
        throw { 
          message: 'Cannot connect to server. Please make sure your backend is running on http://localhost:5000. To enable development mode, create a .env file with VITE_USE_LOCALSTORAGE_FALLBACK=true' 
        };
      }
      
      if (error.response) {
        // Server responded with error status
        const errorMessage = error.response.data?.message || 
                            error.response.data?.error ||
                            `Login failed: ${error.response.status} ${error.response.statusText}`;
        throw { message: errorMessage };
      }
      
      // Other errors
      throw { message: error.message || 'Login failed. Please try again.' };
    }
  },

  // Register new user
  async register(userData) {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, userData);
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      // Development fallback: Use localStorage when backend is not available
      if ((error.code === 'ERR_NETWORK' || error.message === 'Network Error' || error.code === 'ERR_CONNECTION_REFUSED') && USE_LOCALSTORAGE_FALLBACK) {
        console.warn('⚠️ Backend not available, using localStorage fallback (Development Mode)');
        
        // Check if email already exists
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.email === userData.email)) {
          throw { message: 'Email already registered' };
        }
        
        // Create user with mock token
        const newUser = {
          id: Date.now(),
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          role: 'user',
          password: userData.password // In real app, this should be hashed
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        const userDataForStorage = {
          id: newUser.id,
          name: userData.name,
          email: userData.email,
          role: 'user'
        };
        
        // Store mock token and user
        localStorage.setItem('token', 'dev-token-' + Date.now());
        localStorage.setItem('user', JSON.stringify(userDataForStorage));
        
        return { 
          token: 'dev-token-' + Date.now(),
          user: userDataForStorage 
        };
      }
      
      // Handle different types of errors
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || error.code === 'ERR_CONNECTION_REFUSED') {
        throw { 
          message: 'Cannot connect to server. Please make sure your backend is running on http://localhost:5000. To enable development mode, create a .env file with VITE_USE_LOCALSTORAGE_FALLBACK=true' 
        };
      }
      
      if (error.response) {
        // Server responded with error status
        const errorMessage = error.response.data?.message || 
                            error.response.data?.error ||
                            `Registration failed: ${error.response.status} ${error.response.statusText}`;
        throw { message: errorMessage };
      }
      
      // Other errors
      throw { message: error.message || 'Registration failed. Please try again.' };
    }
  },

  // Forgot password
  async forgotPassword(email) {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to send reset email' };
    }
  },

  // Reset password
  async resetPassword(token, newPassword) {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
        token,
        newPassword
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Password reset failed' };
    }
  },

  // Verify token
  async verifyToken() {
    try {
      const response = await api.get(API_ENDPOINTS.AUTH.VERIFY_TOKEN);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Token verification failed' };
    }
  },

  // Logout
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user from localStorage
  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
};

