import api from './api';
import { API_ENDPOINTS } from '../config/api';

export const adminService = {
  // Dashboard stats
  async getDashboardStats() {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN.DASHBOARD_STATS);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch dashboard stats' };
    }
  },

  // Classes
  async getClasses() {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN.CLASSES);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch classes' };
    }
  },

  async createClass(classData) {
    try {
      const response = await api.post(API_ENDPOINTS.ADMIN.CLASSES, classData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create class' };
    }
  },

  async updateClass(id, classData) {
    try {
      const response = await api.put(`${API_ENDPOINTS.ADMIN.CLASSES}/${id}`, classData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update class' };
    }
  },

  async deleteClass(id) {
    try {
      const response = await api.delete(`${API_ENDPOINTS.ADMIN.CLASSES}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete class' };
    }
  },

  // Events
  async getEvents() {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN.EVENTS);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch events' };
    }
  },

  async createEvent(eventData) {
    try {
      const response = await api.post(API_ENDPOINTS.ADMIN.EVENTS, eventData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create event' };
    }
  },

  async updateEvent(id, eventData) {
    try {
      const response = await api.put(`${API_ENDPOINTS.ADMIN.EVENTS}/${id}`, eventData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update event' };
    }
  },

  async deleteEvent(id) {
    try {
      const response = await api.delete(`${API_ENDPOINTS.ADMIN.EVENTS}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete event' };
    }
  },

  async getEventReviews(eventId) {
    try {
      const response = await api.get(`${API_ENDPOINTS.ADMIN.EVENTS}/${eventId}/reviews`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch event reviews' };
    }
  },

  // Staff
  async getStaff() {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN.STAFF);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch staff' };
    }
  },

  async createStaff(staffData) {
    try {
      const response = await api.post(API_ENDPOINTS.ADMIN.STAFF, staffData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create staff member' };
    }
  },

  async updateStaff(id, staffData) {
    try {
      const response = await api.put(`${API_ENDPOINTS.ADMIN.STAFF}/${id}`, staffData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update staff member' };
    }
  },

  async deleteStaff(id) {
    try {
      const response = await api.delete(`${API_ENDPOINTS.ADMIN.STAFF}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete staff member' };
    }
  },

  // Reviews
  async getReviews() {
    try {
      const response = await api.get(API_ENDPOINTS.ADMIN.REVIEWS);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch reviews' };
    }
  },

  async updateReviewStatus(id, status) {
    try {
      const response = await api.put(`${API_ENDPOINTS.ADMIN.REVIEWS}/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update review status' };
    }
  },

  async deleteReview(id) {
    try {
      const response = await api.delete(`${API_ENDPOINTS.ADMIN.REVIEWS}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete review' };
    }
  }
};

