/* =========================================================
   LUXORA TEXTILES — API Stubs (Backend Ready)
   ========================================================= */

'use strict';

const API_BASE = '/api/v1'; // Replace with actual backend URL

// ─── HTTP Helper ───
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  try {
    const res = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return await res.json();
  } catch (err) {
    console.warn('[LuxoraAPI] Request failed (using mock data):', err.message);
    return null;
  }
}

// ─── Products API ───
export const ProductsAPI = {
  async getAll(filters = {}) {
    // TODO: implement — using local data for now
    return apiRequest('/products', { method: 'GET' });
  },

  async getById(id) {
    return apiRequest(`/products/${id}`);
  },

  async search(query) {
    return apiRequest(`/products/search?q=${encodeURIComponent(query)}`);
  },

  async getCollections() {
    return apiRequest('/collections');
  },
};

// ─── Cart API ───
export const CartAPI = {
  async getCart() {
    return apiRequest('/cart');
  },

  async addItem(productId, quantity = 1, color = null) {
    return apiRequest('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity, color }),
    });
  },

  async removeItem(itemId) {
    return apiRequest(`/cart/items/${itemId}`, { method: 'DELETE' });
  },

  async updateQuantity(itemId, quantity) {
    return apiRequest(`/cart/items/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    });
  },

  async clearCart() {
    return apiRequest('/cart', { method: 'DELETE' });
  },
};

// ─── Wishlist API ───
export const WishlistAPI = {
  async getWishlist() {
    return apiRequest('/wishlist');
  },

  async addItem(productId) {
    return apiRequest('/wishlist/items', {
      method: 'POST',
      body: JSON.stringify({ productId }),
    });
  },

  async removeItem(productId) {
    return apiRequest(`/wishlist/items/${productId}`, { method: 'DELETE' });
  },
};

// ─── User / Auth API ───
export const AuthAPI = {
  async register(data) {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async login(email, password) {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async logout() {
    return apiRequest('/auth/logout', { method: 'POST' });
  },

  async getProfile() {
    return apiRequest('/auth/me');
  },
};

// ─── Newsletter API ───
export const NewsletterAPI = {
  async subscribe(email) {
    return apiRequest('/newsletter/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },
};

// ─── Contact API ───
export const ContactAPI = {
  async sendMessage(data) {
    return apiRequest('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// ─── Orders API ───
export const OrdersAPI = {
  async createOrder(cartId, shippingAddress) {
    return apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify({ cartId, shippingAddress }),
    });
  },

  async getOrders() {
    return apiRequest('/orders');
  },

  async getOrderById(orderId) {
    return apiRequest(`/orders/${orderId}`);
  },
};

// ─── Newsletter Form Handler ───
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('newsletter-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value.trim();
    if (!email) return;

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Subscribing...';
    btn.disabled = true;

    // Stub: always succeeds for now
    await new Promise(r => setTimeout(r, 800));
    window.LuxoraUI?.showToast('Subscribed!', 'Welcome to the Luxora family', 'success');
    form.reset();
    btn.textContent = 'Subscribe';
    btn.disabled = false;
  });

  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      await new Promise(r => setTimeout(r, 1000));
      window.LuxoraUI?.showToast('Message Sent!', "We'll be in touch within 24 hours", 'success');
      contactForm.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
    });
  }
});
