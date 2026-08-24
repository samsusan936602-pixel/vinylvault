/**
 * VinylVault Products Module
 * Handles product rendering, filtering, and detail pages.
 */

const Products = {
  all: [],
  loaded: false,

  async load() {
    if (this.loaded) return this.all;
    this.all = await API.getProducts();
    this.loaded = true;
    return this.all;
  },

  getByCategory(category) {
    return this.all.filter(p => p.category === category);
  },

  getById(id) {
    return this.all.find(p => p.id === id || p.sku === id);
  },

  search(query) {
    const q = query.toLowerCase();
    return this.all.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  },

  getBestSellers(limit = 5) {
    return this.all.filter(p => p.badge === 'best' || p.rating >= 4.7).slice(0, limit);
  },

  getNewArrivals(limit = 8) {
    return this.all.filter(p => p.badge === 'new').slice(0, limit);
  },

  getOnSale(limit = 8) {
    return this.all.filter(p => p.comparePrice && p.comparePrice > p.price).slice(0, limit);
  },

  sortBy(products, sort) {
    switch (sort) {
      case 'price-low': return [...products].sort((a, b) => a.price - b.price);
      case 'price-high': return [...products].sort((a, b) => b.price - a.price);
      case 'rating': return [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      case 'name': return [...products].sort((a, b) => a.name.localeCompare(b.name));
      default: return products;
    }
  },

  filterByPrice(products, min, max) {
    return products.filter(p => p.price >= min && p.price <= max);
  },

  renderCard(product) {
    const badge = product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge === 'best' ? 'Best Seller' : product.badge === 'new' ? 'New' : 'Sale'}</span>` : '';
    const oldPrice = product.comparePrice ? `<span class="price-original">$${product.comparePrice.toFixed(2)}</span>` : '';
    const stars = this.renderStars(product.rating || 5);

    return `
      <div class="product-card" data-id="${product.id}">
        ${badge}
        <div class="product-image">
          <a href="/product.html?id=${product.id}">
            <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
          </a>
          <div class="product-quick-add" onclick="Products.quickAdd('${product.id}')">Quick Add</div>
        </div>
        <div class="product-info">
          <div class="product-category">${this.formatCategory(product.category)}</div>
          <h3 class="product-name"><a href="/product.html?id=${product.id}">${product.name}</a></h3>
          <div class="product-rating">
            <span class="stars">${stars}</span>
            <span>(${product.reviewCount || 0})</span>
          </div>
          <div class="product-price">
            <span class="price-current">$${product.price.toFixed(2)}</span>
            ${oldPrice}
          </div>
        </div>
      </div>`;
  },

  renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '';
    for (let i = 0; i < full; i++) stars += '\u2605';
    if (half) stars += '\u2606';
    for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '\u2606';
    return stars;
  },

  formatCategory(cat) {
    const map = {
      'storage': 'Record Storage',
      'cleaning': 'Cleaning & Care',
      'display': 'Display',
      'turntable': 'Turntable',
      'listening-room': 'Listening Room',
      'gifts': 'Gifts',
    };
    return map[cat] || cat;
  },

  async quickAdd(productId) {
    const product = this.getById(productId);
    if (!product) return;
    await Cart.add(productId, 1, null);
  },

  async renderGrid(containerId, products) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (products.length === 0) {
      container.innerHTML = '<p class="text-center text-muted" style="grid-column:1/-1;padding:60px;">No products found.</p>';
      return;
    }
    container.innerHTML = products.map(p => this.renderCard(p)).join('');
  },

  async renderDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id) {
      window.location.href = '/shop.html';
      return;
    }

    const product = this.getById(id);
    if (!product) {
      await this.load();
    }

    const p = this.getById(id);
    if (!p) {
      document.getElementById('product-detail-container').innerHTML = '<p class="text-center" style="padding:120px 0;">Product not found.</p>';
      return;
    }

    const container = document.getElementById('product-detail-container');
    const oldPrice = p.comparePrice ? `<span class="detail-price-original">$${p.comparePrice.toFixed(2)}</span>` : '';
    const saveAmount = p.comparePrice ? `<span class="detail-save">Save $${(p.comparePrice - p.price).toFixed(2)}</span>` : '';
    const stars = this.renderStars(p.rating || 5);

    let variantHtml = '';
    if (p.variants && p.variants.length > 0) {
      variantHtml = p.variants.map(v => `
        <div class="variant-group">
          <div class="variant-label">${v.name}</div>
          <div class="variant-options">
            ${v.options.map((opt, i) => `<span class="variant-option${i === 0 ? ' active' : ''}" data-variant="${v.name}" data-value="${opt}">${opt}</span>`).join('')}
          </div>
        </div>`).join('');
    }

    let specsHtml = '';
    if (p.specs) {
      specsHtml = Object.entries(p.specs).map(([k, v]) => `<tr><td>${k.charAt(0).toUpperCase() + k.slice(1)}</td><td>${v}</td></tr>`).join('');
    }

    let thumbsHtml = '';
    if (p.images && p.images.length > 1) {
      thumbsHtml = p.images.map((img, i) => `<div class="product-thumb${i === 0 ? ' active' : ''}" onclick="Products.switchImage(this, '${img}')"><img src="${img}" alt="${p.name} view ${i + 1}" loading="lazy"></div>`).join('');
    }

    container.innerHTML = `
      <div class="product-detail">
        <div class="product-gallery">
          <div class="product-main-image" id="main-image">
            <img src="${p.images[0]}" alt="${p.name}" id="main-product-img">
          </div>
          ${p.images && p.images.length > 1 ? `<div class="product-thumbs">${thumbsHtml}</div>` : ''}
        </div>
        <div class="product-info-detail">
          <div class="product-category">${this.formatCategory(p.category)}</div>
          <h1>${p.name}</h1>
          <div class="product-detail-rating">
            <span class="stars" style="color:var(--antique-gold);letter-spacing:2px;">${stars}</span>
            <span>${p.rating || 5.0} (${p.reviewCount || 0} reviews)</span>
          </div>
          <div class="product-detail-price">
            <span class="detail-price-current">$${p.price.toFixed(2)}</span>
            ${oldPrice}
            ${saveAmount}
          </div>
          <p class="product-detail-desc">${p.description}</p>
          ${variantHtml}
          <div class="variant-group">
            <div class="variant-label">Quantity</div>
            <div class="qty-selector">
              <button class="qty-btn" onclick="Products.updateQty(-1)">-</button>
              <input type="number" class="qty-input" id="product-qty" value="1" min="1" max="99">
              <button class="qty-btn" onclick="Products.updateQty(1)">+</button>
            </div>
          </div>
          <div class="product-actions">
            <button class="btn btn-primary btn-lg" style="flex:1" onclick="Products.addToCart('${p.id}')">Add to Cart</button>
            <button class="btn btn-dark btn-lg" onclick="Products.buyNow('${p.id}')">Buy Now</button>
          </div>
          <div class="product-meta">
            <div class="meta-row"><span class="meta-label">SKU</span><span class="meta-value">${p.sku}</span></div>
            <div class="meta-row"><span class="meta-label">Category</span><span class="meta-value">${this.formatCategory(p.category)}</span></div>
            ${p.specs && p.specs.material ? `<div class="meta-row"><span class="meta-label">Material</span><span class="meta-value">${p.specs.material}</span></div>` : ''}
            ${p.specs && p.specs.dimensions ? `<div class="meta-row"><span class="meta-label">Dimensions</span><span class="meta-value">${p.specs.dimensions}</span></div>` : ''}
            ${p.specs && p.specs.weight ? `<div class="meta-row"><span class="meta-label">Weight</span><span class="meta-value">${p.specs.weight}</span></div>` : ''}
            <div class="meta-row"><span class="meta-label">Shipping</span><span class="meta-value">Free shipping on orders over $50</span></div>
            <div class="meta-row"><span class="meta-label">Returns</span><span class="meta-value">7-day return policy</span></div>
          </div>
        </div>
      </div>
      <div class="product-tabs">
        <div class="tab-headers">
          <div class="tab-header active" onclick="Products.switchTab(event, 'desc')">Description</div>
          <div class="tab-header" onclick="Products.switchTab(event, 'specs')">Specifications</div>
          <div class="tab-header" onclick="Products.switchTab(event, 'shipping')">Shipping & Returns</div>
        </div>
        <div class="tab-content active" id="tab-desc">
          <p>${p.description}</p>
          ${p.longDescription ? `<p>${p.longDescription}</p>` : ''}
        </div>
        <div class="tab-content" id="tab-specs">
          ${specsHtml ? `<table>${specsHtml}</table>` : '<p>No specifications available.</p>'}
        </div>
        <div class="tab-content" id="tab-shipping">
          <p><strong>Shipping:</strong> Free standard shipping on all orders over $50 within the United States. Orders under $50 ship for a flat rate of $7.99. Most orders arrive within 3-5 business days.</p>
          <p><strong>Returns:</strong> We offer a 7-day return policy from the date of delivery. Items must be unused and in original packaging. See our <a href="/policies/returns.html">Return Policy</a> for details.</p>
        </div>
      </div>`;

    // Update breadcrumb
    const breadcrumb = document.getElementById('product-breadcrumb');
    if (breadcrumb) {
      breadcrumb.innerHTML = `<a href="/">Home</a> <span>/</span> <a href="/shop.html">Shop</a> <span>/</span> <a href="/category.html?cat=${p.category}">${this.formatCategory(p.category)}</a> <span>/</span> ${p.name}`;
    }

    // Render related products
    const related = this.all.filter(item => item.category === p.category && item.id !== p.id).slice(0, 4);
    const relatedContainer = document.getElementById('related-products-grid');
    if (relatedContainer && related.length > 0) {
      relatedContainer.innerHTML = related.map(item => this.renderCard(item)).join('');
    }
  },

  switchImage(thumb, url) {
    document.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    document.getElementById('main-product-img').src = url;
  },

  switchTab(e, tabId) {
    document.querySelectorAll('.tab-header').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    document.getElementById('tab-' + tabId).classList.add('active');
  },

  updateQty(delta) {
    const input = document.getElementById('product-qty');
    let val = parseInt(input.value) + delta;
    if (val < 1) val = 1;
    if (val > 99) val = 99;
    input.value = val;
  },

  getSelectedVariant() {
    const variants = {};
    document.querySelectorAll('.variant-option.active').forEach(el => {
      variants[el.dataset.variant] = el.dataset.value;
    });
    return Object.keys(variants).length > 0 ? variants : null;
  },

  async addToCart(productId) {
    const qty = parseInt(document.getElementById('product-qty').value);
    const variant = this.getSelectedVariant();
    await Cart.add(productId, qty, variant);
  },

  async buyNow(productId) {
    const qty = parseInt(document.getElementById('product-qty').value);
    const variant = this.getSelectedVariant();
    await Cart.add(productId, qty, variant);
    window.location.href = '/checkout.html';
  },

  async renderShopPage() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('cat');
    const sort = params.get('sort') || 'featured';
    const search = params.get('q');
    const minPrice = parseFloat(params.get('min')) || 0;
    const maxPrice = parseFloat(params.get('max')) || 9999;

    await this.load();

    let products = this.all;
    if (category) products = this.getByCategory(category);
    if (search) products = this.search(search);
    products = this.filterByPrice(products, minPrice, maxPrice);
    products = this.sortBy(products, sort);

    const container = document.getElementById('shop-grid');
    const countEl = document.getElementById('shop-count');

    if (countEl) countEl.textContent = `${products.length} products`;
    if (container) {
      if (products.length === 0) {
        container.innerHTML = '<p class="text-center text-muted" style="grid-column:1/-1;padding:60px;">No products found matching your criteria.</p>';
      } else {
        container.innerHTML = products.map(p => this.renderCard(p)).join('');
      }
    }

    // Update active filters
    if (category) {
      document.querySelectorAll('.filter-list a').forEach(a => a.classList.remove('active'));
      const activeLink = document.querySelector(`.filter-list a[data-cat="${category}"]`);
      if (activeLink) activeLink.classList.add('active');
    }

    // Update title
    const titleEl = document.getElementById('shop-title');
    if (titleEl) {
      if (category) {
        titleEl.textContent = this.formatCategory(category);
      } else if (search) {
        titleEl.textContent = `Search: "${search}"`;
      } else {
        titleEl.textContent = 'All Products';
      }
    }
  },
};

window.Products = Products;