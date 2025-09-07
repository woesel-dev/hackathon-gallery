// src/api/api.js

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

/**
 * Generic API request wrapper
 * @param {string} endpoint - API endpoint (e.g., "/projects")
 * @param {string} method - HTTP method (default: GET)
 * @param {Object|null} body - Request body (JSON)
 * @param {Object} headers - Additional headers
 * @returns {Promise<any>}
 */
export async function apiRequest(endpoint, method = "GET", body = null, headers = {}) {
  const config = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, config);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error ${response.status}: ${errorText}`);
  }

  return response.json();
}
