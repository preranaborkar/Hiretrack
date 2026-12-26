import axios from 'axios';

const TOKEN_KEY = 'jobtrackr_token';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach JWT token to every protected API request
apiClient.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Convert Axios errors into readable messages
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      (error.request
        ? 'Cannot connect to the server. Make sure the backend is running.'
        : 'Something went wrong. Please try again.');
    return Promise.reject(new Error(message));
  }
);

export default apiClient;
