import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    
    // Handle common errors
    if (error.response?.status === 404) {
      throw new Error('Resource not found');
    } else if (error.response?.status === 400) {
      throw new Error(error.response.data?.detail || 'Invalid request');
    } else if (error.response?.status >= 500) {
      throw new Error('Server error. Please try again later.');
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please check your connection.');
    } else if (!error.response) {
      throw new Error('Network error. Please check your connection.');
    }
    
    return Promise.reject(error);
  }
);

// API Functions

/**
 * Get all rooms
 */
export const getRooms = async () => {
  try {
    const response = await api.get('/rooms');
    return response.data;
  } catch (error) {
    console.error('Error fetching rooms:', error);
    throw error;
  }
};

/**
 * Get room by ID
 */
export const getRoomById = async (roomId) => {
  try {
    const response = await api.get(`/rooms/${roomId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching room ${roomId}:`, error);
    throw error;
  }
};

/**
 * Check room availability
 */
export const checkAvailability = async (availabilityData) => {
  try {
    const response = await api.post('/availability/check', {
      check_in: availabilityData.checkIn,
      check_out: availabilityData.checkOut,
      room_type: availabilityData.roomType,
      num_guests: parseInt(availabilityData.numGuests)
    });
    return response.data;
  } catch (error) {
    console.error('Error checking availability:', error);
    throw error;
  }
};

/**
 * Create a new reservation
 */
export const createReservation = async (reservationData) => {
  try {
    const response = await api.post('/reservations', {
      guest_name: reservationData.name,
      guest_email: reservationData.email,
      guest_phone: reservationData.phone,
      check_in: reservationData.checkIn,
      check_out: reservationData.checkOut,
      room_type: reservationData.roomType,
      num_guests: parseInt(reservationData.guests),
      special_requests: reservationData.specialRequests || '',
      language: reservationData.language || 'fr'
    });
    return response.data;
  } catch (error) {
    console.error('Error creating reservation:', error);
    throw error;
  }
};

/**
 * Get all reservations (admin)
 */
export const getReservations = async (limit = 100) => {
  try {
    const response = await api.get(`/reservations?limit=${limit}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching reservations:', error);
    throw error;
  }
};

/**
 * Get reservation by ID
 */
export const getReservationById = async (reservationId) => {
  try {
    const response = await api.get(`/reservations/${reservationId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching reservation ${reservationId}:`, error);
    throw error;
  }
};

/**
 * Update reservation status
 */
export const updateReservationStatus = async (reservationId, status) => {
  try {
    const response = await api.put(`/reservations/${reservationId}/status`, {
      status: status
    });
    return response.data;
  } catch (error) {
    console.error(`Error updating reservation ${reservationId}:`, error);
    throw error;
  }
};

/**
 * Health check
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

/**
 * Test backend connection
 */
export const testConnection = async () => {
  try {
    const response = await api.get('/');
    console.log('Backend connection successful:', response.data);
    return response.data;
  } catch (error) {
    console.error('Backend connection failed:', error);
    throw error;
  }
};

export default api;