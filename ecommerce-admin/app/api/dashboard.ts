const API_BASE_URL = 'http://localhost:5000/api';

// Dashboard API calls
export const dashboardAPI = {
  // Get overall dashboard statistics
  getOverallStats: async () => {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch dashboard stats');
    }
    return response.json();
  },

  // Get seller-specific dashboard statistics
  getSellerStats: async (sellerId: number) => {
    const response = await fetch(`${API_BASE_URL}/dashboard/seller/${sellerId}/stats`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch seller dashboard stats');
    }
    return response.json();
  },
};
