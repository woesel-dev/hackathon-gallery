// src/entities/User.js
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const User = {
  /**
   * Get currently logged-in user
   * @returns {Promise<Object>}
   */
  async me() {
    const response = await fetch(`${API_BASE}/me`, {
      credentials: "include", // if using cookies for auth
    });

    if (!response.ok) {
      throw new Error("Not authenticated");
    }

    return response.json();
  },

  /**
   * Login (example: Google OAuth or simple email/password)
   * This is a placeholder, adapt to your backend
   */
  async login() {
    // Redirect to login page or trigger OAuth
    window.location.href = `${API_BASE}/auth/login`;
  },

  /**
   * Logout
   */
  async logout() {
    const response = await fetch(`${API_BASE}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Logout failed");
    }
  },
};
