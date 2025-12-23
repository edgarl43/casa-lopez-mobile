import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configuration
const API_BASE_URL = __DEV__
  ? 'http://localhost:3000/api'  // Development
  : 'https://api.casalopez.com/api';  // Production

const TOKEN_KEY = '@casa_lopez_auth_token';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (add auth token)
apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor (handle errors)
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      await AsyncStorage.removeItem(TOKEN_KEY);
      // Navigate to login (implement based on your navigation setup)
      // NavigationService.navigate('Login');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
  }) => apiClient.post('/auth/register', data),

  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    if (response.data.token) {
      await AsyncStorage.setItem(TOKEN_KEY, response.data.token);
    }
    return response;
  },

  logout: async () => {
    await AsyncStorage.removeItem(TOKEN_KEY);
  },

  getCurrentUser: () => apiClient.get('/auth/me'),

  updateProfile: (data: any) => apiClient.patch('/auth/profile', data),

  changePassword: (currentPassword: string, newPassword: string) =>
    apiClient.post('/auth/change-password', { currentPassword, newPassword }),
};

// Properties API
export const propertiesAPI = {
  getAll: (params?: any) => apiClient.get('/properties', { params }),

  getById: (id: string) => apiClient.get(`/properties/${id}`),

  getFeatured: () => apiClient.get('/properties/featured/list'),

  getSimilar: (id: string) => apiClient.get(`/properties/${id}/similar`),

  searchByLocation: (latitude: number, longitude: number, radius?: number) =>
    apiClient.post('/properties/search/location', { latitude, longitude, radius }),
};

// Search API
export const searchAPI = {
  search: (criteria: any, page = 1, limit = 20) =>
    apiClient.post('/search', { ...criteria, page, limit }),

  getSuggestions: (query: string) =>
    apiClient.get('/search/suggestions', { params: { query } }),
};

// Saved API
export const savedAPI = {
  // Properties
  getSavedProperties: () => apiClient.get('/saved/properties'),
  
  saveProperty: (propertyId: string, data?: any) =>
    apiClient.post(`/saved/properties/${propertyId}`, data),
  
  updateSavedProperty: (propertyId: string, data: any) =>
    apiClient.patch(`/saved/properties/${propertyId}`, data),
  
  unsaveProperty: (propertyId: string) =>
    apiClient.delete(`/saved/properties/${propertyId}`),

  // Searches
  getSavedSearches: () => apiClient.get('/saved/searches'),
  
  saveSearch: (data: { name: string; criteria: any; notificationsEnabled?: boolean; frequency?: string }) =>
    apiClient.post('/saved/searches', data),
  
  updateSavedSearch: (searchId: string, data: any) =>
    apiClient.patch(`/saved/searches/${searchId}`, data),
  
  deleteSavedSearch: (searchId: string) =>
    apiClient.delete(`/saved/searches/${searchId}`),
  
  executeSavedSearch: (searchId: string, page = 1, limit = 20) =>
    apiClient.get(`/saved/searches/${searchId}/results`, { params: { page, limit } }),
};

// Leads API
export const leadsAPI = {
  create: (data: {
    firstName: string;
    lastName?: string;
    email: string;
    phone?: string;
    message?: string;
    source?: string;
    leadType?: string;
    interestedPropertyId?: string;
  }) => apiClient.post('/leads', data),

  getAll: (params?: any) => apiClient.get('/leads', { params }),

  getById: (id: string) => apiClient.get(`/leads/${id}`),

  update: (id: string, data: any) => apiClient.patch(`/leads/${id}`, data),

  addNote: (id: string, content: string) =>
    apiClient.post(`/leads/${id}/notes`, { content }),
};

// Valuations API
export const valuationsAPI = {
  submit: (data: {
    firstName?: string;
    lastName?: string;
    email: string;
    phone?: string;
    address: string;
    city?: string;
    state?: string;
    zipCode?: string;
    propertyType?: string;
    bedrooms?: number;
    bathrooms?: number;
    squareFeet?: number;
  }) => apiClient.post('/valuations', data),

  getMyValuations: () => apiClient.get('/valuations/my-valuations'),

  getById: (id: string) => apiClient.get(`/valuations/${id}`),
};

// Messages API
export const messagesAPI = {
  getConversations: () => apiClient.get('/messages/conversations'),

  getMessages: (conversationId: string, page = 1, limit = 50) =>
    apiClient.get(`/messages/conversations/${conversationId}`, { params: { page, limit } }),

  send: (data: {
    receiverId: string;
    content: string;
    messageType?: string;
    propertyId?: string;
    conversationId?: string;
    attachments?: any[];
  }) => apiClient.post('/messages/send', data),

  markAsRead: (messageId: string) =>
    apiClient.patch(`/messages/${messageId}/read`),
};

// Market API
export const marketAPI = {
  getStats: (params: { city?: string; state?: string; zipCode?: string; propertyType?: string }) =>
    apiClient.get('/market/stats', { params }),

  getNeighborhoods: (city: string, state: string) =>
    apiClient.get('/market/neighborhoods', { params: { city, state } }),

  getTrends: (period = '6months') =>
    apiClient.get('/market/trends', { params: { period } }),
};

// Vendors API
export const vendorsAPI = {
  getAll: (params?: { category?: string; featured?: boolean; page?: number; limit?: number }) =>
    apiClient.get('/vendors', { params }),

  getById: (id: string) => apiClient.get(`/vendors/${id}`),

  getByCategory: (category: string) =>
    apiClient.get(`/vendors/category/${category}`),
};

// Notifications API
export const notificationsAPI = {
  getAll: (params?: { page?: number; limit?: number; unreadOnly?: boolean }) =>
    apiClient.get('/notifications', { params }),

  getUnreadCount: () => apiClient.get('/notifications/unread-count'),

  markAsRead: (id: string) => apiClient.patch(`/notifications/${id}/read`),

  markAllAsRead: () => apiClient.post('/notifications/mark-all-read'),

  delete: (id: string) => apiClient.delete(`/notifications/${id}`),
};

// Users API
export const usersAPI = {
  getProfile: () => apiClient.get('/users/profile'),

  updatePreferences: (preferences: any) =>
    apiClient.patch('/users/preferences', { preferences }),

  getDashboard: () => apiClient.get('/users/dashboard'),

  getAgents: () => apiClient.get('/users/agents'),

  getAgentById: (agentId: string) => apiClient.get(`/users/agents/${agentId}`),
};

// Utility functions
export const setAuthToken = async (token: string) => {
  await AsyncStorage.setItem(TOKEN_KEY, token);
};

export const getAuthToken = async () => {
  return await AsyncStorage.getItem(TOKEN_KEY);
};

export const clearAuthToken = async () => {
  await AsyncStorage.removeItem(TOKEN_KEY);
};

export default apiClient;
