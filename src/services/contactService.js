import api from './api';
import { API_ENDPOINTS } from '../config/api';

export const contactService = {
  // Submit contact form
  async submitContactForm(contactData) {
    try {
      const response = await api.post(API_ENDPOINTS.PUBLIC.CONTACT, contactData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to submit contact form' };
    }
  }
};

