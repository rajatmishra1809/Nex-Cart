/**
 * NexCart - Cart Page & Checkout Component
 */

import store from "../store.js";
import { navigateTo } from "../router.js";

const Cart = {
  async render() {
    return `
      <!-- Main Page Container -->
      <div id="cart-page-container" class="fade-in"></div>

      <!-- Checkout Modal -->
      <div class="modal-backdrop" id="checkout-modal">
        <div class="modal-card glass-panel" id="modal-card-content">
          <!-- Populated dynamically via JS -->
        </div>
      </div>
    `;
  },

  async afterRender() {
    const container = document.getElementById("cart-page-container");
    if (!container) return;

    // Helper: Star rating generator
    const renderStars = (rating) => {
      const rounded = Math.round(rating);
      let starsHtml = "";
      for (let i = 1; i <= 5; i++) {
        if (i <= rounded) {
          starsHtml += `
            <svg class="star-icon" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>`;
        } else {
          starsHtml += `
            <svg class="star-icon" style="fill: none; stroke: rgba(255,255,255,0.15);" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>`;
        }
      }
      return starsHtml;
    };

    // Render cart structure dynamically
    const updateCartView = () => {
      const state = store.getState();
      const cart = state.cart;

      if (cart.length === 0) {
        container.innerHTML = `
          <div class="empty-cart glass-panel">
            <svg class="empty-cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any premium workspace gear to your cart yet.</p>
            <a href="/" data-link class="btn-primary" style="display: inline-flex; width: auto; padding: 12px 30px;">Explore Products</a>
          </div>
        `;
        return;
      }

      const subtotal = store.getCartSubtotal();
      const discount = state.couponDiscount;
      const shipping = store.getShippingCost();
      const tax = store.getTaxCost();
      const total = store.getCartTotal();

      container.innerHTML = `
        <h1 style="font-size: 2.25rem; margin-bottom: 8px;">Shopping Cart</h1>
        <p style="color: var(--text-secondary); margin-bottom: 30px;">Review your selections and proceed to secure checkout.</p>

        <div class="cart-layout">
          <!-- Left: Cart Items List -->
          <div class="cart-items-list">
            ${cart
              .map((item) => {
                const p = item.product;
                return `
                <div class="cart-item glass-panel" data-id="${p.id}">
                  <div class="cart-item-img-wrapper">
                    <img src="${p.image}" alt="${p.name}" class="cart-item-img">
                  </div>
                  <div class="cart-item-details">
                    <h4><a href="/product/${p.id}" data-link>${p.name}</a></h4>
                    <p>${p.category}</p>
                  </div>
                  <div class="cart-item-price">$${p.price.toFixed(2)}</div>
                  <div class="cart-item-qty">
                    <button class="cart-item-qty-btn qty-dec-btn" data-id="${p.id}">−</button>
                    <input type="number" class="cart-item-qty-input" value="${item.quantity}" min="1" max="99" readonly>
                    <button class="cart-item-qty-btn qty-inc-btn" data-id="${p.id}">+</button>
                  </div>
                  <button class="cart-item-remove" data-id="${p.id}" title="Remove Item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              `;
              })
              .join("")}
          </div>

          <!-- Right: Summary Panel -->
          <div class="summary-card glass-panel">
            <h3 class="summary-title">Order Summary</h3>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>$${subtotal.toFixed(2)}</span>
            </div>
            
            ${
              discount > 0
                ? `
              <div class="summary-row" style="color: var(--color-emerald);">
                <span>Promo Discount (${state.activeCoupon})</span>
                <span>-$${discount.toFixed(2)}</span>
              </div>
            `
                : ""
            }

            <div class="summary-row">
              <span>Shipping</span>
              <span>${shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div class="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>$${tax.toFixed(2)}</span>
            </div>

            <!-- Promo Code Form -->
            <div class="promo-container">
              <input type="text" id="promo-input" class="promo-input" placeholder="Promo Code" value="${
                state.activeCoupon || ""
              }" ${state.activeCoupon ? "readonly" : ""}>
              <button id="promo-submit-btn" class="promo-btn">
                ${state.activeCoupon ? "Remove" : "Apply"}
              </button>
            </div>
            <div id="promo-status" class="promo-status" style="display: none;"></div>

            <div class="summary-row total">
              <span>Total</span>
              <span>$${total.toFixed(2)}</span>
            </div>

            <button class="btn-primary btn-checkout" id="checkout-trigger-btn" style="margin-top: 24px;">
              Proceed to Secure Checkout
            </button>
          </div>
        </div>
      `;

      // Bind Listeners
      bindCartActions();
    };

    // Bind event listeners for items adjustments
    const bindCartActions = () => {
      // Decrease quantity
      container.querySelectorAll(".qty-dec-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-id");
          const item = store.getState().cart.find((i) => i.product.id === parseInt(id));
          if (item) {
            store.updateQuantity(id, item.quantity - 1);
          }
        });
      });

      // Increase quantity
      container.querySelectorAll(".qty-inc-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-id");
          const item = store.getState().cart.find((i) => i.product.id === parseInt(id));
          if (item) {
            store.updateQuantity(id, item.quantity + 1);
          }
        });
      });

      // Remove item
      container.querySelectorAll(".cart-item-remove").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-id");
          store.removeFromCart(id);
        });
      });

      // Promo code action
      const promoInput = document.getElementById("promo-input");
      const promoBtn = document.getElementById("promo-submit-btn");
      const promoStatus = document.getElementById("promo-status");

      if (promoBtn && promoInput && promoStatus) {
        promoBtn.addEventListener("click", () => {
          const hasActive = store.getState().activeCoupon;
          if (hasActive) {
            // Remove coupon
            store.removeCoupon();
          } else {
            const code = promoInput.value;
            if (!code) return;

            const res = store.applyCoupon(code);
            if (res.success) {
              promoStatus.textContent = `Promo code applied: ${res.discountPercent}% Off!`;
              promoStatus.className = "promo-status success";
              promoStatus.style.display = "block";
            } else {
              promoStatus.textContent = res.message;
              promoStatus.className = "promo-status error";
              promoStatus.style.display = "block";
            }
          }
        });
      }

      // Checkout click trigger
      const checkoutTrigger = document.getElementById("checkout-trigger-btn");
      if (checkoutTrigger) {
        checkoutTrigger.addEventListener("click", openCheckoutModal);
      }
    };

    // Checkout Modal Manager
    const openCheckoutModal = () => {
      const modal = document.getElementById("checkout-modal");
      const modalContent = document.getElementById("modal-card-content");
      const total = store.getCartTotal();

      modalContent.innerHTML = `
        <div class="modal-header">
          <h3 style="font-size: 1.4rem;">Secure Checkout</h3>
          <button class="modal-close" id="modal-close-btn">&times;</button>
        </div>
        <form id="checkout-form">
          <div class="form-group">
            <label class="form-label" for="card-name">Cardholder Name</label>
            <input type="text" id="card-name" class="form-input" placeholder="John Doe" required minlength="3">
          </div>
          <div class="form-group">
            <label class="form-label" for="card-email">Email Address</label>
            <input type="email" id="card-email" class="form-input" placeholder="john@example.com" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="card-number">Card Number</label>
            <input type="text" id="card-number" class="form-input" placeholder="0000 0000 0000 0000" maxlength="19" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="card-expiry">Expiry Date</label>
              <input type="text" id="card-expiry" class="form-input" placeholder="MM/YY" maxlength="5" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="card-cvc">CVC</label>
              <input type="text" id="card-cvc" class="form-input" placeholder="123" maxlength="3" required>
            </div>
          </div>
          <button type="submit" class="btn-primary" style="width: 100%; margin-top: 12px;" id="pay-button">
            Pay $${total.toFixed(2)}
          </button>
        </form>
      `;

      modal.classList.add("active");

      // Card Formatting Listeners
      const cardNumber = document.getElementById("card-number");
      const cardExpiry = document.getElementById("card-expiry");
      const cardCvc = document.getElementById("card-cvc");

      cardNumber.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "");
        let formatted = val.match(/.{1,4}/g);
        e.target.value = formatted ? formatted.join(" ") : "";
      });

      cardExpiry.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "");
        if (val.length >= 2) {
          e.target.value = val.slice(0, 2) + "/" + val.slice(2, 4);
        } else {
          e.target.value = val;
        }
      });

      cardCvc.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
      });

      // Close modal
      const closeBtn = document.getElementById("modal-close-btn");
      closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
      });

      // Submit Form
      const form = document.getElementById("checkout-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Simulate secure loading
        const payBtn = document.getElementById("pay-button");
        payBtn.disabled = true;
        payBtn.textContent = "Processing Payment...";

        setTimeout(() => {
          const orderNum = "NEX-" + Math.floor(100000 + Math.random() * 900000);
          
          // Clear cart
          store.clearCart();

          // Render Success Screen
          modalContent.innerHTML = `
            <div class="success-overlay fade-in">
              <div class="checkmark-circle">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3>Order Confirmed!</h3>
              <p>Thank you for shopping with NexCart. Your payment was approved.</p>
              <div class="glass-panel" style="padding: 12px 24px; font-weight: 600; font-family: var(--font-headings); letter-spacing: 0.05em; color: var(--color-cyan); margin-bottom: 24px;">
                Reference: ${orderNum}
              </div>
              <button class="btn-primary" id="success-home-btn" style="width: auto; padding: 12px 30px;">
                Continue Shopping
              </button>
            </div>
          `;

          const successBtn = document.getElementById("success-home-btn");
          successBtn.addEventListener("click", () => {
            modal.classList.remove("active");
            navigateTo("/");
          });
        }, 1500);
      });
    };

    // Subscribing page updates and cleanups
    const unsubscribe = store.subscribe(() => {
      const stillMounted = document.getElementById("cart-page-container");
      if (!stillMounted) {
        unsubscribe();
        return;
      }
      updateCartView();
    });

    // Initial load
    updateCartView();
  }
};

export default Cart;
