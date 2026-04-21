// src/config/general.js

export const APPURL = {
  // Development/Production URLs
  BASE_URL: 'https://tot-hygiene-server.vercel.app',
  
  // API Endpoints
  ENDPOINTS: {
    LOGIN: '/mobile-auth/login',
    SETUP:'mobile-auth/setup-password',
    PROFILE:'onboarding/white/all',
    
    CHECK_IN: '/mobile-auth/check-in',
    CHECK_OUT: '/mobile-auth/check-out',
    GET_PROFILE: '/mobile-auth/profile',
    UPDATE_PROFILE: '/mobile-auth/update-profile',
    GET_ATTENDANCE: '/mobile-auth/attendance',
    FACE_VERIFY: '/mobile-auth/face-verify',
  },
  
  // Other configuration
  TIMEOUT: 30000,
  RETRY_COUNT: 3,
};

// Optional: Environment-based URL configuration
export const getBaseUrl = () => {
  // You can switch based on environment
  if (__DEV__) {
    // Development URL (can be localhost or dev server)
    return 'https://tot-hygiene-server.vercel.app';
    // return 'http://localhost:3000'; // For local development
  }
  // Production URL
  return 'https://tot-hygiene-server.vercel.app';
};

// API headers configuration
export const getHeaders = (token = null) => {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// Axios instance creator (optional but recommended)
import axios from 'axios';

export const createApiClient = (token = null) => {
  const client = axios.create({
    baseURL: APPURL.BASE_URL,
    timeout: APPURL.TIMEOUT,
    headers: getHeaders(token),
  });
  
  // Request interceptor
  client.interceptors.request.use(
    async (config) => {
      // Add token to requests if not already present
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      console.log(`📤 API Request: ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
      return config;
    },
    (error) => {
      console.log('Request Error:', error);
      return Promise.reject(error);
    }
  );
  
  // Response interceptor
  client.interceptors.response.use(
    (response) => {
      console.log(`📥 API Response: ${response.status} ${response.config.url}`);
      return response;
    },
    (error) => {
      console.log('Response Error:', error?.response?.data || error.message);
      return Promise.reject(error);
    }
  );
  
  return client;
};