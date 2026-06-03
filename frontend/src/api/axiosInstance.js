import axios from 'axios';

// Whitelist both Vite and Create React App environment variables, fallback to 8080
const API_URL = import.meta.env?.VITE_API_URL || 'http://localhost:8080';

const axiosInstance = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor: Attach JWT Bearer Token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('mf_jwt_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Catch 401 Unauthorized errors and force logout
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn('⚠️ JWT expired or unauthorized (401). Forcing logout...');
      
      // Clear authentication local storage
      localStorage.removeItem('mf_jwt_token');
      localStorage.removeItem('mf_current_user');
      
      // Redirect to login page and trigger browser reload to reset context states
      window.location.href = '/?session_expired=true';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
