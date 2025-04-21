/**
 * Application configuration
 * This file centralizes all configuration variables for the application
 */

// API Base URL from environment variables
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8100/api';

// Application base URL (for client-side navigation)
export const APP_BASE_URL = process.env.NEXT_PUBLIC_APP_BASE_URL || 'http://localhost:4000';

export const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_CLOUDFRONT_BASE_URL;

// Other configuration constants can be added here
export const CONFIG = {
  apiBaseUrl: API_BASE_URL,
  appBaseUrl: APP_BASE_URL,
  imageBaseUrl : IMAGE_BASE_URL,
  // Add other configuration variables as needed
};

export default CONFIG; 