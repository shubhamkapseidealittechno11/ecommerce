const API_BASE_URL = 'http://localhost:5000/api';

export interface CreateOrderData {
  customerId: number;
  sellerId: number;
  totalAmount: number;
  shippingAddress: string;
  status?: string;
}

// Order API calls
export const orderAPI = {
  // Get all orders with optional filters
  getAll: async (filters?: { sellerId?: number; customerId?: number; status?: string }) => {
    const queryParams = new URLSearchParams();
    if (filters?.sellerId) queryParams.append('sellerId', filters.sellerId.toString());
    if (filters?.customerId) queryParams.append('customerId', filters.customerId.toString());
    if (filters?.status) queryParams.append('status', filters.status);

    const response = await fetch(`${API_BASE_URL}/orders?${queryParams.toString()}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch orders');
    }
    return response.json();
  },

  // Get single order by ID
  getById: async (id: number) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch order');
    }
    return response.json();
  },

  // Get seller's orders
  getSellerOrders: async (sellerId: number) => {
    const response = await fetch(`${API_BASE_URL}/orders/seller/${sellerId}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch seller orders');
    }
    return response.json();
  },

  // Create new order
  create: async (data: CreateOrderData) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create order');
    }
    return response.json();
  },

  // Update order status
  updateStatus: async (id: number, status: string) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update order status');
    }
    return response.json();
  },
};

// Order status constants
export const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
] as const;

export type OrderStatus = typeof ORDER_STATUSES[number];
