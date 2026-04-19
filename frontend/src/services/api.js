import axios from 'axios';

const getBaseURL = () => {
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  
  // If we're on localhost, assume the backend is on port 5000 of the same host
  if (window.location.hostname === 'localhost') {
    return 'http://localhost:5000/api';
  }
  
  // Fallback for custom domains or production URLs
  return '/api'; 
};

const api = axios.create({
  baseURL: getBaseURL(),
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // Added headers to prevent tunnel providers (like localtunnel or ngrok) 
  // from blocking our API requests with HTML warning pages when accessed via mobile.
  config.headers['Bypass-Tunnel-Reminder'] = 'true';
  config.headers['ngrok-skip-browser-warning'] = 'true';
  
  return config;
});

export default api;
