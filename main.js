/**
 * Kabir Pharmacy - Main JavaScript
 * Shared utilities, navigation, cart management, and toast notifications.
 */

// ===== CART MANAGEMENT =====
const Cart = (() => {
  const STORAGE_KEY = 'kp_cart';

  function getItems() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateCartBadge();
    document.dispatchEvent(new CustomEvent('cartUpdated', { detail: { items } }));
  }

  function addItem(product, qty = 1) {
    const items = getItems();
    const existing = items.find(item => item.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        image: product.image,
        qty: qty,
      });
    }
    saveItems(items);
    Toast.success(`${product.name} added to cart`);
  }

  function removeItem(productId) {
    const items = getItems().filter(item => item.id !== productId);
    saveItems(items);
  }

  function updateQty(productId, qty) {
    const items = getItems();
    const item = items.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      saveItems(items);
    }
  }

  function getTotal() {
    return getItems().reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  function getCount() {
    return getItems().reduce((sum, item) => sum + item.qty, 0);
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
    updateCartBadge();
    document.dispatchEvent(new CustomEvent('cartUpdated', { detail: { items: [] } }));
  }

  function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = getCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  return { getItems, addItem, removeItem, updateQty, getTotal, getCount, clear, updateCartBadge };
})();

// ===== AUTH MANAGEMENT =====
const Auth = (() => {
  const TOKEN_KEY = 'kp_auth_token';
  const USER_KEY = 'kp_user';

  function isLoggedIn() {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  function getUser() {
    try {
      const u = localStorage.getItem(USER_KEY);
      if (u) return JSON.parse(u);
      // Default to demo user Shahid Khan from design
      return window.DEMO_DATA ? window.DEMO_DATA.user : { name: 'Shahid Khan', email: 'shahid@example.com' };
    } catch {
      return { name: 'Shahid Khan', email: 'shahid@example.com' };
    }
  }

  function login(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    updateAuthUI();
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    updateAuthUI();
    const isCustomerView = window.location.pathname.includes('/customer_view/');
    const isAdminView = window.location.pathname.includes('/admin/');
    if (isCustomerView || isAdminView) {
      window.location.href = '../index.html';
    } else {
      window.location.href = 'index.html';
    }
  }

  function updateAuthUI() {
    const userContainers = document.querySelectorAll('#nav-user-container, .auth-link');
    const user = getUser();
    const firstName = user && user.name ? user.name.split(' ')[0] : 'Shahid';
    const isCustomerView = window.location.pathname.includes('/customer_view/');
    const profileHref = isCustomerView ? 'profile.html' : 'customer_view/profile.html';

    userContainers.forEach(container => {
      container.innerHTML = `
        <div class="relative group">
          <a href="${profileHref}" class="flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-primary-600 transition-colors">
            <svg class="w-5 h-5 stroke-[2] text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span class="hidden sm:inline">${firstName}</span>
          </a>
        </div>
      `;
    });
  }

  return { isLoggedIn, getUser, login, logout, updateAuthUI };
})();

// ===== TOAST NOTIFICATIONS =====
const Toast = (() => {
  function show(message, type = 'success', duration = 3000) {
    if (typeof Toastify === 'function') {
      const bgColors = {
        success: '#0F7A3F',
        error: '#ef4444',
        info: '#3b82f6'
      };
      Toastify({
        text: message,
        duration: duration,
        gravity: "bottom",
        position: "right",
        style: {
          background: bgColors[type] || '#0F7A3F',
          borderRadius: "0.75rem",
          fontWeight: "600",
          fontSize: "0.875rem",
          boxShadow: "0 10px 25px -5px rgba(0,0,0,0.2)"
        }
      }).showToast();
    }
  }

  return {
    success: (msg, dur) => show(msg, 'success', dur),
    error: (msg, dur) => show(msg, 'error', dur),
    info: (msg, dur) => show(msg, 'info', dur),
  };
})();

// ===== FORM VALIDATION =====
const Validate = (() => {
  function email(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
  function phone(value) {
    return /^[6-9]\d{9}$/.test(value.replace(/\s/g, ''));
  }
  function pin(value) {
    return /^\d{6}$/.test(value);
  }
  function required(value) {
    return value && value.trim().length > 0;
  }
  function minLength(value, len) {
    return value && value.trim().length >= len;
  }
  function password(value) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/.test(value);
  }

  return { email, phone, pin, required, minLength, password };
})();

// ===== UTILITIES =====
function formatPrice(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function toggleMobileNav() {
  const panel = document.getElementById('mobile-nav-panel');
  if (panel) {
    panel.classList.toggle('hidden');
  }
}

// ===== INIT ON DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  // Ensure default cart has 3 items if uninitialized (matching navbar.png cart badge '3')
  if (Cart.getItems().length === 0 && !localStorage.getItem('kp_cart_initialized')) {
    if (window.DEMO_DATA && window.DEMO_DATA.products) {
      const p1 = DEMO_DATA.products.find(p => p.id === 1);
      const p2 = DEMO_DATA.products.find(p => p.id === 2);
      const p6 = DEMO_DATA.products.find(p => p.id === 6);
      if (p1) Cart.addItem(p1, 1);
      if (p2) Cart.addItem(p2, 1);
      if (p6) Cart.addItem(p6, 1);
      localStorage.setItem('kp_cart_initialized', 'true');
    }
  }

  // Ensure user is initialized as Shahid
  if (!localStorage.getItem('kp_user') && window.DEMO_DATA) {
    localStorage.setItem('kp_user', JSON.stringify(DEMO_DATA.user));
    localStorage.setItem('kp_auth_token', 'demo_token_shahid');
  }

  Cart.updateCartBadge();
  Auth.updateAuthUI();

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});
