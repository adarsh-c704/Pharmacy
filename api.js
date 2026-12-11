/**
 * Kabir Pharmacy - API Module
 * Centralized API configuration and request functions.
 * Currently uses demo data; replace endpoints when backend is ready.
 * 
 * INTEGRATION POINT: Replace BASE_URL and remove demo data fallbacks
 * when FastAPI backend is connected.
 */

const API = (() => {
  // ===== CONFIGURATION =====
  const CONFIG = {
    BASE_URL: '/api/v1', // Replace with actual FastAPI server URL
    TIMEOUT: 10000,
    USE_DEMO_DATA: true, // Set to false when backend is live
  };

  // ===== HELPER: Simulate API delay =====
  function simulateDelay(ms = 300) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // ===== HELPER: Make HTTP Request =====
  async function request(endpoint, options = {}) {
    if (CONFIG.USE_DEMO_DATA) {
      await simulateDelay(200);
      return handleDemoRequest(endpoint, options);
    }

    const url = `${CONFIG.BASE_URL}${endpoint}`;
    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      ...options,
    };

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), CONFIG.TIMEOUT);

      const response = await fetch(url, {
        ...defaultOptions,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new APIError(response.status, errorData.message || 'Request failed');
      }

      return await response.json();
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new APIError(408, 'Request timeout');
      }
      throw error;
    }
  }

  // ===== AUTH HEADERS =====
  function getAuthHeaders() {
    const token = localStorage.getItem('kp_auth_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  // ===== CUSTOM ERROR CLASS =====
  class APIError extends Error {
    constructor(status, message) {
      super(message);
      this.status = status;
      this.name = 'APIError';
    }
  }

  // ===== DEMO DATA HANDLER =====
  function handleDemoRequest(endpoint, options = {}) {
    const method = (options.method || 'GET').toUpperCase();

    // Products
    if (endpoint === '/products' && method === 'GET') {
      return { success: true, data: DEMO_DATA.products, total: DEMO_DATA.products.length };
    }
    if (endpoint.startsWith('/products/') && method === 'GET') {
      const id = parseInt(endpoint.split('/')[2]);
      const product = DEMO_DATA.products.find(p => p.id === id);
      return product ? { success: true, data: product } : { success: false, message: 'Product not found' };
    }

    // Categories
    if (endpoint === '/categories' && method === 'GET') {
      return { success: true, data: DEMO_DATA.categories };
    }

    // Orders
    if (endpoint === '/orders' && method === 'GET') {
      return { success: true, data: DEMO_DATA.orders };
    }
    if (endpoint.startsWith('/orders/') && method === 'GET') {
      const id = endpoint.split('/')[2];
      const order = DEMO_DATA.orders.find(o => o.id === id);
      return order ? { success: true, data: order } : { success: false, message: 'Order not found' };
    }
    if (endpoint === '/orders' && method === 'POST') {
      return { success: true, data: { orderId: 'KP' + (10459 + Math.floor(Math.random() * 100)) }, message: 'Order placed successfully' };
    }

    // User / Auth
    if (endpoint === '/auth/login' && method === 'POST') {
      return { success: true, data: { token: 'demo_token_12345', user: DEMO_DATA.user } };
    }
    if (endpoint === '/auth/register' && method === 'POST') {
      return { success: true, data: { token: 'demo_token_12345', user: { ...DEMO_DATA.user, emailVerified: false } }, message: 'Account created' };
    }
    if (endpoint === '/auth/forgot-password' && method === 'POST') {
      return { success: true, message: 'Password reset code sent to your email address.', demoOtp: '123456' };
    }
    if (endpoint === '/auth/verify-reset-code' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      if (body.code === '123456' || body.code?.length === 6) {
        return { success: true, message: 'Code verified successfully.' };
      }
      return { success: false, message: 'Invalid verification code. Please try again.' };
    }
    if (endpoint === '/auth/reset-password' && method === 'POST') {
      return { success: true, message: 'Password has been reset successfully.' };
    }
    if (endpoint === '/auth/send-verification' && method === 'POST') {
      return { success: true, message: 'Verification email sent successfully.', demoOtp: '123456' };
    }
    if (endpoint === '/auth/verify-email' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      if (body.code === '123456' || body.code?.length === 6) {
        return { success: true, message: 'Email address verified successfully!' };
      }
      return { success: false, message: 'Invalid 6-digit code. Please enter the valid OTP.' };
    }
    if (endpoint === '/user/profile' && method === 'GET') {
      return { success: true, data: DEMO_DATA.user };
    }

    // Admin
    if (endpoint === '/admin/stats' && method === 'GET') {
      return { success: true, data: DEMO_DATA.adminStats };
    }
    if (endpoint === '/admin/inventory' && method === 'GET') {
      return { success: true, data: DEMO_DATA.adminInventory };
    }
    if (endpoint === '/admin/orders' && method === 'GET') {
      return { success: true, data: DEMO_DATA.adminOrders };
    }

    return { success: false, message: 'Endpoint not found' };
  }

  // ===== PUBLIC API =====
  return {
    CONFIG,

    // Products
    getProducts: (params = {}) => request('/products', { method: 'GET' }),
    getProduct: (id) => request(`/products/${id}`, { method: 'GET' }),
    searchProducts: (query) => request(`/products?search=${encodeURIComponent(query)}`, { method: 'GET' }),

    // Categories
    getCategories: () => request('/categories', { method: 'GET' }),

    // Orders
    getOrders: () => request('/orders', { method: 'GET' }),
    getOrder: (id) => request(`/orders/${id}`, { method: 'GET' }),
    placeOrder: (orderData) => request('/orders', { method: 'POST', body: JSON.stringify(orderData) }),

    // Auth
    login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
    getProfile: () => request('/user/profile', { method: 'GET' }),
    forgotPassword: (email) => request('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
    verifyResetCode: (email, code) => request('/auth/verify-reset-code', { method: 'POST', body: JSON.stringify({ email, code }) }),
    resetPassword: (email, code, newPassword) => request('/auth/reset-password', { method: 'POST', body: JSON.stringify({ email, code, newPassword }) }),
    sendEmailVerification: (email) => request('/auth/send-verification', { method: 'POST', body: JSON.stringify({ email }) }),
    verifyEmail: (email, code) => request('/auth/verify-email', { method: 'POST', body: JSON.stringify({ email, code }) }),

    // Admin
    getAdminStats: () => request('/admin/stats', { method: 'GET' }),
    getInventory: () => request('/admin/inventory', { method: 'GET' }),
    getAdminOrders: () => request('/admin/orders', { method: 'GET' }),

    // Error class
    APIError,
  };
})();
