const API_BASE_URL = 'http://localhost:5000/api';

// Seller API calls
export const sellerAPI = {
  // Get all sellers
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/sellers`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch sellers');
    }
    return response.json();
  },

  // Get seller profile
  getProfile: async (id: number) => {
    const response = await fetch(`${API_BASE_URL}/sellers/${id}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch seller profile');
    }
    return response.json();
  },

  // Update seller profile
  updateProfile: async (id: number, data: { name?: string; phone?: string; address?: string }) => {
    const response = await fetch(`${API_BASE_URL}/sellers/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update seller profile');
    }
    return response.json();
  },
};
