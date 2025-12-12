import axios from 'axios';

const API_BASE_URL = 'http://localhost:5002/api'; // Updated to match backend port

// Fetch all places
export const fetchPlaces = async (filters = {}) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/places`, { params: filters });
    return response.data;
  } catch (error) {
    console.error('Error fetching places:', error);
    throw error;
  }
};

// Fetch a single place by ID
export const fetchPlaceById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/places/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching place:', error);
    throw error;
  }
};

// Add places to itinerary
export const addToItinerary = async (userId, places) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/itinerary`, { userId, places });
    return response.data;
  } catch (error) {
    console.error('Error adding to itinerary:', error);
    throw error;
  }
};

// Fetch itinerary by user ID
export const fetchItinerary = async (userId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/itinerary/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching itinerary:', error);
    throw error;
  }
};