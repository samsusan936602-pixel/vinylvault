/**
 * VinylVault Cart Module
 */

const Cart = {
  items: [],

  async init() {
    await this.load();
    this.updateCount();
  },

  async load() {
    this.items = await API.getCart();
  },

  async add(productId, qty = 1, variant = null) {
    await API.addToCart(productId, qty, variant);
    await this.load();
    this.updateCount();
    Toast.show('Added to cart!', 'success');
  },

  async update(productId, qty) {
    if (qty < 1) return this.remove(productId);
    await API.updateCart(productId, qty);
    await this.load();
    this.updateCount();
  },

  async remove(productId) {
    await API.removeFromCart(productId);
    await this.load();
    this.updateCount();
    Toast.show('Item removed from cart', 'success');
  },

  async clear() {
    await API.clearCart();
    this.items = [];
    this.updateCount();
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  },

  getSubtotal(products) {
    return this.items.reduce((sum, item) => {
      const product = products.find(p => p.id === item.productId);
      if (!product) return sum;
      return sum + product.price * item.qty;
    }, 0);
  },

  getShipping(subtotal) {
    return subtotal >= 50 ? 0 : 7.99;
  },

  getTax(subtotal) {
    return subtotal * 0.029; // Colorado state sales tax ~2.9%
  },

  getTotal(products) {
    const subtotal = this.getSubtotal(products);
    const shipping = this.getShipping(subtotal);
    const tax = this.getTax(subtotal);
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  },

  updateCount() {
    const count = this.getCount();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  async renderCartPage() {
    const container = document.getElementById('cart-container');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <h3>Your cart is empty</h3>
          <p>Discover premium accessories for your vinyl collection.</p>
          <a href="/shop.html" class="btn btn-primary">Explore Products</a>
        </div>`;
      return;
    }

    const products = await API.getProducts();
    const totals = this.getTotal(products);

    let html = '<div class="cart-layout"><div class="cart-items"><div class="cart-header"><div>Product</div><div>Price</div><div>Quantity</div><div>Total</div><div></div></div>';

    this.items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (!product) return;
      html += `
        <div class="cart-item" data-id="${product.id}">
          <div class="cart-item-product">
            <div class="cart-item-img"><img src="${product.images[0]}" alt="${product.name}" loading="lazy"></div>
            <div class="cart-item-info">
              <h4><a href="/product.html?id=${product.id}">${product.name}</a></h4>
              <p>${item.variant ? Object.entries(item.variant).map(([k,v]) => `${k}: ${v}`).join(', ') : 'Standard'}</p>
            </div>
          </div>
          <div class="cart-item-price">$${product.price.toFixed(2)}</div>
          <div class="cart-item-qty">
            <button onclick="Cart.update('${product.id}', ${item.qty - 1})">-</button>
            <span>${item.qty}</span>
            <button onclick="Cart.update('${product.id}', ${item.qty + 1})">+</button>
          </div>
          <div class="cart-item-total">$${(product.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-remove" onclick="Cart.remove('${product.id}')">&times;</div>
        </div>`;
    });

    html += '</div>';

    html += `
      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>$${totals.subtotal.toFixed(2)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${totals.shipping === 0 ? 'FREE' : '$' + totals.shipping.toFixed(2)}</span></div>
        <div class="summary-row"><span>Tax (CO)</span><span>$${totals.tax.toFixed(2)}</span></div>
        <div class="summary-row summary-total"><span>Total</span><span>$${totals.total.toFixed(2)}</span></div>
        <a href="/checkout.html" class="btn btn-primary btn-block btn-lg mt-3">Proceed to Checkout</a>
        <a href="/shop.html" class="btn btn-ghost btn-block mt-2">Continue Shopping</a>
      </div>
    </div>`;

    container.innerHTML = html;
  },
};

window.Cart = Cart;