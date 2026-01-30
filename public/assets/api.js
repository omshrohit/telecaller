/**
 * API Helper Functions
 * 
 * CHANGE THIS: Update API_BASE_URL to match your backend server
 * Example: const API_BASE_URL = 'http://localhost:3000';
 */
const API_BASE_URL = window.location.origin; // Uses current origin (works for same-domain)

/**
 * Make API request with error handling
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...(options.headers || {}),
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json().catch(() => ({ message: 'Invalid response' }));
    
    return {
      ok: response.ok,
      status: response.status,
      data,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      data: { message: error.message || 'Network error. Please check your connection.' },
    };
  }
}

/**
 * API Endpoints
 */
const API = {
  signup: (email, password) => 
    apiRequest('/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  login: (email, password) => 
    apiRequest('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  forgotPassword: (email) => 
    apiRequest('/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (token, password) => 
    apiRequest(`/reset-password/${token}`, {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),

  logout: () =>
    apiRequest('/logout', {
      method: 'GET',
    }),
};

