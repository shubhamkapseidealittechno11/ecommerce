const API_BASE_URL = 'http://localhost:5000/api';

// Product API calls
export const productAPI = {
  // Get all products with optional filters
  getAll: async (filters?: { sellerId?: number; categoryId?: number; minPrice?: number; maxPrice?: number }) => {
    const queryParams = new URLSearchParams();
    if (filters?.sellerId) queryParams.append('sellerId', filters.sellerId.toString());
    if (filters?.categoryId) queryParams.append('categoryId', filters.categoryId.toString());
    if (filters?.minPrice) queryParams.append('minPrice', filters.minPrice.toString());
    if (filters?.maxPrice) queryParams.append('maxPrice', filters.maxPrice.toString());

    const response = await fetch(`${API_BASE_URL}/products?${queryParams.toString()}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch products');
    }
    return response.json();
  },

  // Get single product by ID
  getById: async (id: number) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch product');
    }
    return response.json();
  },

  // Get products by category
  getByCategory: async (categoryId: number) => {
    const response = await fetch(`${API_BASE_URL}/products/category/${categoryId}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch products');
    }
    return response.json();
  },

  // Create new product
  create: async (formData: any) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      body: formData, 
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create product');
    }
    return response.json();
  },

  // Update product
  update: async (id: number, formData: FormData) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      body: formData,
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update product');
    }
    return response.json();
  },

  // Delete product
  delete: async (id: number) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to delete product');
    }
    return response.json();
  },
};
