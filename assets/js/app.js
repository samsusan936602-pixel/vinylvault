/**
 * VinylVault Main App
 * Handles navigation, scroll effects, animations, and page init.
 */

const App = {
  init() {
    this.initNavbar();
    this.initMobileMenu();
    this.initScrollTop();
    this.initAOS();
    this.initCookieBanner();
    this.initNewsletter();
    this.initQuickView();

    // Init modules
    Cart.init();
    Auth.init();

    // Page-specific init
    const page = document.body.dataset.page;
    if (page) {
      this.initPage(page);
    }
  },

  initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const handleScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  },

  initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('mobile-open');
    });
    // Close on link click
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('mobile-open');
      });
    });
  },

  initScrollTop() {
    const btn = document.querySelector('.scroll-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },

  initAOS() {
    // Simple scroll-based animation trigger
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-aos]').forEach(el => {
      observer.observe(el);
    });
  },

  initCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (!banner) return;
    if (!localStorage.getItem('vv_cookie_consent')) {
      setTimeout(() => banner.classList.add('show'), 1500);
    }
    const accept = banner.querySelector('.cookie-accept');
    const decline = banner.querySelector('.cookie-decline');
    if (accept) accept.addEventListener('click', () => {
      localStorage.setItem('vv_cookie_consent', 'accepted');
      banner.classList.remove('show');
    });
    if (decline) decline.addEventListener('click', () => {
      localStorage.setItem('vv_cookie_consent', 'declined');
      banner.classList.remove('show');
    });
  },

  initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = form.querySelector('input').value;
      if (!email) return;
      const btn = form.querySelector('button');
      const originalText = btn.textContent;
      btn.textContent = 'Subscribing...';
      btn.disabled = true;
      try {
        await API.subscribe(email);
        Toast.show('Successfully subscribed! Check your inbox.', 'success');
        form.reset();
      } catch (err) {
        Toast.show('Subscription failed. Please try again.', 'error');
      }
      btn.textContent = originalText;
      btn.disabled = false;
    });
  },

  initQuickView() {
    // Delegate click for quick-add buttons
    document.addEventListener('click', async (e) => {
      if (e.target.classList.contains('product-quick-add')) {
        e.preventDefault();
        const card = e.target.closest('.product-card');
        if (!card) return;
        const id = card.dataset.id;
        if (id) {
          await Cart.add(id, 1, null);
        }
      }
    });
  },

  async initPage(page) {
    switch (page) {
      case 'home':
        await Products.load();
        const bestSellers = Products.getBestSellers(5);
        const bestContainer = document.getElementById('best-sellers-grid');
        if (bestContainer && bestSellers.length > 0) {
          bestContainer.innerHTML = bestSellers.map(p => Products.renderCard(p)).join('');
        }
        break;
      case 'shop':
        await Products.load();
        await Products.renderShopPage();
        // Filter listeners
        document.querySelectorAll('.filter-list a').forEach(link => {
          link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.dataset.cat;
            const url = new URL(window.location.href);
            if (cat) url.searchParams.set('cat', cat);
            else url.searchParams.delete('cat');
            window.location.href = url.toString();
          });
        });
        // Sort listener
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
          sortSelect.value = new URLSearchParams(window.location.search).get('sort') || 'featured';
          sortSelect.addEventListener('change', (e) => {
            const url = new URL(window.location.href);
            url.searchParams.set('sort', e.target.value);
            window.location.href = url.toString();
          });
        }
        break;
      case 'product':
        await Products.load();
        await Products.renderDetailPage();
        break;
      case 'cart':
        await Products.load();
        await Cart.renderCartPage();
        break;
      case 'checkout':
        await Products.load();
        if (!Auth.requireAuth()) return;
        this.initCheckout();
        break;
      case 'login':
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
          loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('[name="email"]').value;
            const password = loginForm.querySelector('[name="password"]').value;
            await Auth.login(email, password);
          });
        }
        break;
      case 'register':
        const regForm = document.getElementById('register-form');
        if (regForm) {
          regForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
              name: regForm.querySelector('[name="name"]').value,
              email: regForm.querySelector('[name="email"]').value,
              password: regForm.querySelector('[name="password"]').value,
            };
            const confirm = regForm.querySelector('[name="confirm"]').value;
            if (data.password !== confirm) {
              Toast.show('Passwords do not match.', 'error');
              return;
            }
            await Auth.register(data);
          });
        }
        break;
      case 'account':
        if (!Auth.requireAuth()) return;
        this.initAccount();
        break;
    }
  },

  initCheckout() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    // Render order summary
    const summaryContainer = document.getElementById('checkout-summary-items');
    const totalsContainer = document.getElementById('checkout-totals');
    if (summaryContainer && Cart.items.length > 0) {
      const products = Products.all;
      let html = '';
      let subtotal = 0;
      Cart.items.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return;
        subtotal += product.price * item.qty;
        html += `
          <div class="checkout-summary-item">
            <img src="${product.images[0]}" alt="${product.name}">
            <div class="checkout-summary-item-info">
              <h4>${product.name}</h4>
              <p>Qty: ${item.qty}</p>
            </div>
            <div class="checkout-summary-item-price">$${(product.price * item.qty).toFixed(2)}</div>
          </div>`;
      });
      summaryContainer.innerHTML = html;
      const shipping = subtotal >= 50 ? 0 : 7.99;
      const tax = subtotal * 0.029;
      const total = subtotal + shipping + tax;
      if (totalsContainer) {
        totalsContainer.innerHTML = `
          <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
          <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span></div>
          <div class="summary-row"><span>Tax (CO)</span><span>$${tax.toFixed(2)}</span></div>
          <div class="summary-row summary-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>`;
      }
    }

    // Shipping option toggle
    document.querySelectorAll('.shipping-option').forEach(opt => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('.shipping-option').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
      });
    });

    // Payment method toggle
    document.querySelectorAll('.payment-method').forEach(method => {
      method.addEventListener('click', () => {
        document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('active'));
        method.classList.add('active');
      });
    });

    // Form submit
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const agree = document.getElementById('agree-terms');
      if (!agree.checked) {
        Toast.show('Please accept the Terms and Return Policy.', 'error');
        return;
      }
      const formData = new FormData(form);
      const orderData = {
        customer: {
          email: formData.get('email'),
          phone: formData.get('phone'),
          firstName: formData.get('firstName'),
          lastName: formData.get('lastName'),
        },
        shipping: {
          address: formData.get('address'),
          city: formData.get('city'),
          state: formData.get('state'),
          zip: formData.get('zip'),
          country: 'United States',
        },
        items: Cart.items,
        totals: Cart.getTotal(Products.all),
      };
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Processing...';
      btn.disabled = true;
      try {
        const result = await API.createOrder(orderData);
        Toast.show('Order placed successfully!', 'success');
        setTimeout(() => {
          window.location.href = '/account.html?order=' + (result.order?.id || '');
        }, 1500);
      } catch (err) {
        Toast.show('Order failed. Please try again.', 'error');
        btn.textContent = 'Place Order';
        btn.disabled = false;
      }
    });
  },

  initAccount() {
    const user = Auth.user;
    if (!user) return;
    const nameEl = document.querySelector('.account-user h4');
    const emailEl = document.querySelector('.account-user p');
    if (nameEl) nameEl.textContent = user.name || 'Collector';
    if (emailEl) emailEl.textContent = user.email || '';

    // Render orders
    const ordersContainer = document.getElementById('account-orders');
    if (ordersContainer) {
      API.getOrders().then(orders => {
        if (orders.length === 0) {
          ordersContainer.innerHTML = '<p class="text-muted">No orders yet. <a href="/shop.html" style="color:var(--antique-gold)">Start shopping</a></p>';
        } else {
          ordersContainer.innerHTML = orders.map(o => `
            <div style="padding:16px;border:1px solid rgba(74,44,26,0.1);border-radius:8px;margin-bottom:12px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                <strong>Order ${o.id}</strong>
                <span style="color:var(--antique-gold);text-transform:capitalize;">${o.status || 'pending'}</span>
              </div>
              <p style="font-size:0.875rem;color:var(--medium-coffee);">${new Date(o.createdAt).toLocaleDateString()} · $${o.totals?.total?.toFixed(2) || '0.00'}</p>
            </div>`).join('');
        }
      });
    }
  },
};

/**
 * Toast Notification System
 */
const Toast = {
  show(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span>${type === 'success' ? '\u2713' : type === 'error' ? '\u2717' : '\u2139'}</span>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  },
};

window.Toast = Toast;

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());