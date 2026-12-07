import { auth } from '../config/firebase';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const requestWithAuth = async (endpoint, options = {}) => {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Authentication required. Please sign in again.');
  }

  const token = await currentUser.getIdToken();
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed (${response.status})`);
  }
  return payload.data ?? payload;
};

export const api = {
  getDashboardStats: () => requestWithAuth('/dashboard/stats'),

  getOrders: ({ status = 'all', search = '' } = {}) => {
    const params = new URLSearchParams();
    if (status && status !== 'all') params.set('status', status);
    if (search.trim()) params.set('search', search.trim());
    const qs = params.toString();
    return requestWithAuth(`/orders${qs ? `?${qs}` : ''}`);
  },

  getOrderById: (orderId) => requestWithAuth(`/orders/${orderId}`),

  updateOrderStatus: (orderId, status) =>
    requestWithAuth(`/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  importOrdersBatch: (records) =>
    requestWithAuth('/orders/import', {
      method: 'POST',
      body: JSON.stringify({ records }),
    }),

  getCustomers: () => requestWithAuth('/customers'),
};