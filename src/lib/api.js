/**
 * API layer — all client-side calls. USE_MOCK=true uses localStorage.
 * To go live: set USE_MOCK=false and set BASE_URL to backend endpoint.
 */
const API = {
  BASE_URL: '/api',
  USE_MOCK: true,

  // ===== Auth =====
  login(email, password) {
    if (this.USE_MOCK) {
      return new Promise(r => setTimeout(() => {
        const user = { id: 1, name: email.split('@')[0], email };
        localStorage.setItem('vv_user', JSON.stringify(user));
        localStorage.setItem('vv_token', 'mock_token_' + Date.now());
        r({ success: true, user, token: 'mock_token' });
      }, 200));
    }
    return fetch(this.BASE_URL + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(r => r.json());
  },

  register(data) {
    if (this.USE_MOCK) {
      return new Promise(r => setTimeout(() => {
        const user = { id: Date.now(), name: data.name, email: data.email };
        localStorage.setItem('vv_user', JSON.stringify(user));
        localStorage.setItem('vv_token', 'mock_token_' + Date.now());
        r({ success: true, user, token: 'mock_token' });
      }, 200));
    }
    return fetch(this.BASE_URL + '/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(r => r.json());
  },

  logout() {
    localStorage.removeItem('vv_user');
    localStorage.removeItem('vv_token');
    return Promise.resolve({ success: true });
  },

  getProfile() {
    if (this.USE_MOCK) {
      const user = localStorage.getItem('vv_user');
      return Promise.resolve(user ? JSON.parse(user) : null);
    }
    const token = localStorage.getItem('vv_token');
    return fetch(this.BASE_URL + '/auth/profile', {
      headers: { Authorization: 'Bearer ' + token },
    }).then(r => r.json());
  },

  // ===== Cart =====
  getCart() { return Promise.resolve(JSON.parse(localStorage.getItem('vv_cart') || '[]')); },

  addToCart(productId, qty, variant) {
    const cart = JSON.parse(localStorage.getItem('vv_cart') || '[]');
    const existing = cart.find(i => i.productId === productId && JSON.stringify(i.variant) === JSON.stringify(variant));
    if (existing) existing.qty += qty;
    else cart.push({ productId, qty, variant, addedAt: Date.now() });
    localStorage.setItem('vv_cart', JSON.stringify(cart));
    return Promise.resolve({ success: true, cart });
  },

  updateCart(itemId, qty) {
    const cart = JSON.parse(localStorage.getItem('vv_cart') || '[]');
    const item = cart.find(i => i.productId === itemId);
    if (item) item.qty = qty;
    localStorage.setItem('vv_cart', JSON.stringify(cart));
    return Promise.resolve({ success: true, cart });
  },

  removeFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem('vv_cart') || '[]');
    cart = cart.filter(i => i.productId !== itemId);
    localStorage.setItem('vv_cart', JSON.stringify(cart));
    return Promise.resolve({ success: true, cart });
  },

  clearCart() {
    localStorage.removeItem('vv_cart');
    return Promise.resolve({ success: true });
  },

  // ===== Orders =====
  createOrder(orderData) {
    if (this.USE_MOCK) {
      return new Promise(r => setTimeout(() => {
        const order = { ...orderData, id: 'VV-' + Date.now(), status: 'pending', createdAt: new Date().toISOString() };
        const orders = JSON.parse(localStorage.getItem('vv_orders') || '[]');
        orders.push(order);
        localStorage.setItem('vv_orders', JSON.stringify(orders));
        localStorage.removeItem('vv_cart');
        r({ success: true, order });
      }, 300));
    }
    return fetch(this.BASE_URL + '/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    }).then(r => r.json());
  },

  getOrders() {
    if (this.USE_MOCK) return Promise.resolve(JSON.parse(localStorage.getItem('vv_orders') || '[]'));
    const token = localStorage.getItem('vv_token');
    return fetch(this.BASE_URL + '/orders', { headers: { Authorization: 'Bearer ' + token } }).then(r => r.json());
  },

  getOrder(id) {
    if (this.USE_MOCK) {
      const orders = JSON.parse(localStorage.getItem('vv_orders') || '[]');
      return Promise.resolve(orders.find(o => o.id === id));
    }
    return fetch(this.BASE_URL + '/orders/' + id).then(r => r.json());
  },

  // ===== Newsletter =====
  subscribe(email) {
    if (this.USE_MOCK) {
      return new Promise(r => setTimeout(() => {
        const subs = JSON.parse(localStorage.getItem('vv_subscribers') || '[]');
        if (!subs.includes(email)) subs.push(email);
        localStorage.setItem('vv_subscribers', JSON.stringify(subs));
        r({ success: true });
      }, 200));
    }
    return fetch(this.BASE_URL + '/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).then(r => r.json());
  },

  // ===== Contact =====
  sendContact(data) {
    if (this.USE_MOCK) {
      return new Promise(r => setTimeout(() => r({ success: true, message: 'Message received. We will respond within 24 hours.' }), 200));
    }
    return fetch(this.BASE_URL + '/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(r => r.json());
  },
};

export default API;