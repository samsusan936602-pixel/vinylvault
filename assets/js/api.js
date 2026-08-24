/**
 * VinylVault API Layer
 * All API calls are wrapped here. Currently returns mock data from localStorage.
 * To go live: change BASE_URL to your backend endpoint.
 */

const API = {
  BASE_URL: '/api',
  USE_MOCK: true,

  async request(method, path, data = null) {
    if (this.USE_MOCK) {
      return this.mockRequest(method, path, data);
    }
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    const token = localStorage.getItem('vv_token');
    if (token) options.headers['Authorization'] = `Bearer ${token}`;
    if (data) options.body = JSON.stringify(data);
    const res = await fetch(this.BASE_URL + path, options);
    if (!res.ok) throw new Error(`API ${res.status}: ${res.statusText}`);
    return res.json();
  },

  async get(path, params) {
    if (params) {
      const qs = new URLSearchParams(params).toString();
      path += `?${qs}`;
    }
    return this.request('GET', path);
  },

  async post(path, data) {
    return this.request('POST', path, data);
  },

  async put(path, data) {
    return this.request('PUT', path, data);
  },

  async del(path) {
    return this.request('DELETE', path);
  },

  // ===== Mock layer =====
  async mockRequest(method, path, data) {
    await new Promise(r => setTimeout(r, 200));
    return { ok: true, method, path, data };
  },

  // ===== Auth =====
  login(email, password) {
    if (this.USE_MOCK) {
      const user = { email, name: email.split('@')[0], id: Date.now() };
      localStorage.setItem('vv_user', JSON.stringify(user));
      localStorage.setItem('vv_token', 'mock_token_' + Date.now());
      return Promise.resolve({ success: true, user });
    }
    return this.post('/auth/login', { email, password });
  },

  register(userData) {
    if (this.USE_MOCK) {
      const user = { email: userData.email, name: userData.name || userData.email.split('@')[0], id: Date.now() };
      localStorage.setItem('vv_user', JSON.stringify(user));
      localStorage.setItem('vv_token', 'mock_token_' + Date.now());
      return Promise.resolve({ success: true, user });
    }
    return this.post('/auth/register', userData);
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
    return this.get('/auth/profile');
  },

  // ===== Products =====
  getProducts(params) {
    if (this.USE_MOCK) {
      return fetch('/data/products.json').then(r => r.json());
    }
    return this.get('/products', params);
  },

  getProduct(id) {
    if (this.USE_MOCK) {
      return fetch('/data/products.json')
        .then(r => r.json())
        .then(products => products.find(p => p.id === id || p.sku === id));
    }
    return this.get(`/products/${id}`);
  },

  getCategories() {
    if (this.USE_MOCK) {
      return Promise.resolve([
        { id: 'storage', name: 'Record Storage', slug: 'storage', icon: 'box' },
        { id: 'cleaning', name: 'Cleaning & Maintenance', slug: 'cleaning', icon: 'brush' },
        { id: 'display', name: 'Display & Collection', slug: 'display', icon: 'frame' },
        { id: 'turntable', name: 'Turntable Accessories', slug: 'turntable', icon: 'turntable' },
        { id: 'listening-room', name: 'Listening Room', slug: 'listening-room', icon: 'speaker' },
        { id: 'gifts', name: 'Vinyl Gifts', slug: 'gifts', icon: 'gift' },
      ]);
    }
    return this.get('/categories');
  },

  search(query) {
    if (this.USE_MOCK) {
      return fetch('/data/products.json')
        .then(r => r.json())
        .then(products => products.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
        ));
    }
    return this.get('/search', { q: query });
  },

  // ===== Cart =====
  getCart() {
    if (this.USE_MOCK) {
      return Promise.resolve(JSON.parse(localStorage.getItem('vv_cart') || '[]'));
    }
    return this.get('/cart');
  },

  addToCart(productId, qty, variant) {
    if (this.USE_MOCK) {
      const cart = JSON.parse(localStorage.getItem('vv_cart') || '[]');
      const existing = cart.find(item => item.productId === productId && JSON.stringify(item.variant) === JSON.stringify(variant));
      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({ productId, qty, variant, addedAt: Date.now() });
      }
      localStorage.setItem('vv_cart', JSON.stringify(cart));
      return Promise.resolve({ success: true, cart });
    }
    return this.post('/cart/add', { productId, qty, variant });
  },

  updateCart(itemId, qty) {
    if (this.USE_MOCK) {
      const cart = JSON.parse(localStorage.getItem('vv_cart') || '[]');
      const item = cart.find(i => i.productId === itemId);
      if (item) item.qty = qty;
      localStorage.setItem('vv_cart', JSON.stringify(cart));
      return Promise.resolve({ success: true, cart });
    }
    return this.put(`/cart/${itemId}`, { qty });
  },

  removeFromCart(itemId) {
    if (this.USE_MOCK) {
      let cart = JSON.parse(localStorage.getItem('vv_cart') || '[]');
      cart = cart.filter(i => i.productId !== itemId);
      localStorage.setItem('vv_cart', JSON.stringify(cart));
      return Promise.resolve({ success: true, cart });
    }
    return this.del(`/cart/${itemId}`);
  },

  clearCart() {
    localStorage.removeItem('vv_cart');
    return Promise.resolve({ success: true });
  },

  // ===== Orders =====
  createOrder(orderData) {
    if (this.USE_MOCK) {
      const order = {
        ...orderData,
        id: 'VV-' + Date.now(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      const orders = JSON.parse(localStorage.getItem('vv_orders') || '[]');
      orders.push(order);
      localStorage.setItem('vv_orders', JSON.stringify(orders));
      this.clearCart();
      return Promise.resolve({ success: true, order });
    }
    return this.post('/orders', orderData);
  },

  getOrders() {
    if (this.USE_MOCK) {
      return Promise.resolve(JSON.parse(localStorage.getItem('vv_orders') || '[]'));
    }
    return this.get('/orders');
  },

  getOrder(id) {
    if (this.USE_MOCK) {
      const orders = JSON.parse(localStorage.getItem('vv_orders') || '[]');
      return Promise.resolve(orders.find(o => o.id === id));
    }
    return this.get(`/orders/${id}`);
  },

  // ===== Newsletter =====
  subscribe(email) {
    if (this.USE_MOCK) {
      const subs = JSON.parse(localStorage.getItem('vv_subscribers') || '[]');
      if (!subs.includes(email)) subs.push(email);
      localStorage.setItem('vv_subscribers', JSON.stringify(subs));
      return Promise.resolve({ success: true });
    }
    return this.post('/newsletter/subscribe', { email });
  },

  // ===== Contact =====
  sendContact(data) {
    if (this.USE_MOCK) {
      return Promise.resolve({ success: true, message: 'Message received. We will respond within 24 hours.' });
    }
    return this.post('/contact', data);
  },
};

window.API = API;