// Shopping Cart Manager for VIARO® Immersive

export class CartManager {
  constructor() {
    this.cartItems = []; // Contains { product, qty }
    
    this.drawer = document.getElementById('cart-drawer');
    this.overlay = document.getElementById('cart-overlay');
    this.badge = document.getElementById('cart-badge-count');
    this.container = document.getElementById('cart-items-container');
    this.totalValue = document.getElementById('cart-total-value');
    
    this.initEvents();
  }

  initEvents() {
    // Open drawer
    document.getElementById('cart-drawer-trigger').addEventListener('click', () => this.openCart());
    
    // Close drawer
    document.getElementById('close-cart-trigger').addEventListener('click', () => this.closeCart());
    this.overlay.addEventListener('click', () => this.closeCart());
    
    // Checkout action
    document.getElementById('checkout-btn').addEventListener('click', () => {
      if (this.cartItems.length === 0) {
        alert("Your bag is empty.");
        return;
      }
      alert("Proceeding to VIARO® secure payment gateway. Thank you for shopping with us.");
      this.clearCart();
      this.closeCart();
    });
  }

  openCart() {
    this.drawer.classList.add('open');
    this.overlay.classList.add('open');
  }

  closeCart() {
    this.drawer.classList.remove('open');
    this.overlay.classList.remove('open');
  }

  /**
   * Adds an item to the shopping cart
   */
  addItem(product) {
    const existing = this.cartItems.find(item => item.product.id === product.id);
    
    if (existing) {
      existing.qty += 1;
    } else {
      this.cartItems.push({ product, qty: 1 });
    }

    this.renderCart();
    this.openCart(); // Slide drawer open on item addition
  }

  removeItem(productId) {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
    this.renderCart();
  }

  changeQty(productId, delta) {
    const item = this.cartItems.find(item => item.product.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      this.removeItem(productId);
    } else {
      this.renderCart();
    }
  }

  clearCart() {
    this.cartItems = [];
    this.renderCart();
  }

  /**
   * Calculates sum totals and renders list items
   */
  renderCart() {
    // 1. Calculate totals
    let totalQty = 0;
    let totalPrice = 0;

    this.container.innerHTML = '';

    if (this.cartItems.length === 0) {
      this.container.innerHTML = `<div style="text-align: center; color: rgba(245,245,245,0.4); margin-top: 50px;">BAG IS EMPTY</div>`;
      this.badge.textContent = '0';
      this.totalValue.textContent = '$0.00';
      return;
    }

    this.cartItems.forEach(item => {
      totalQty += item.qty;
      totalPrice += item.product.price * item.qty;

      // Create row element
      const row = document.createElement('div');
      row.className = 'cart-item';
      
      // Select visual thumbnail coloring matching menswear/womenswear
      const imgColor = item.product.id.startsWith('m-') ? '#1a1a1a' : '#141414';

      row.innerHTML = `
        <div class="cart-item-img" style="background-color: ${imgColor}"></div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.product.name}</div>
          <div class="cart-item-price">$${item.product.price}</div>
          <div class="cart-item-quantity">
            <button class="qty-btn dec-btn" data-id="${item.product.id}">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn inc-btn" data-id="${item.product.id}">+</button>
          </div>
        </div>
      `;

      // Event listeners for quantites
      row.querySelector('.dec-btn').addEventListener('click', () => this.changeQty(item.product.id, -1));
      row.querySelector('.inc-btn').addEventListener('click', () => this.changeQty(item.product.id, 1));

      this.container.appendChild(row);
    });

    // 2. Set Badge & Total text
    this.badge.textContent = totalQty.toString();
    this.totalValue.textContent = `$${totalPrice.toLocaleString()}.00`;
  }
}
