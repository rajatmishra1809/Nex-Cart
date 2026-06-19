/**
 * NexCart - Product Detail Page Component
 */

import store from "../store.js";

const ProductDetail = {
  async render(params) {
    const product = store.getProductById(params.id);

    if (!product) {
      return `
        <div class="glass-panel" style="padding: 80px 40px; text-align: center; margin-top: 40px;">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 24px; opacity: 0.8;">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <h2 style="font-size: 2rem; margin-bottom: 12px;">Product Not Found</h2>
          <p style="color: var(--text-secondary); margin-bottom: 30px;">The product you are trying to view does not exist or has been removed.</p>
          <a href="/" data-link class="btn-primary" style="display: inline-flex; width: auto; padding: 12px 30px;">Return to Catalog</a>
        </div>
      `;
    }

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

    return `
      <!-- Back Link -->
      <div style="margin-bottom: 24px;">
        <a href="/" data-link style="display: inline-flex; align-items: center; gap: 8px; font-size: 0.95rem; color: var(--text-secondary); font-weight: 500;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Catalog
        </a>
      </div>

      <!-- Main Layout -->
      <section class="detail-container glass-panel">
        <!-- Left: Image Gallery -->
        <div class="detail-gallery">
          <div class="detail-main-img-wrapper">
            <img src="${product.image}" alt="${product.name}" class="detail-main-img" id="detail-main-img">
          </div>
        </div>

        <!-- Right: Specifications and Pricing -->
        <div class="detail-info">
          <div class="detail-header">
            <span class="detail-category">${product.category}</span>
            <h1 class="detail-title">${product.name}</h1>
            <div class="product-rating" style="margin-bottom: 0;">
              ${renderStars(product.rating)}
              <span class="rating-count" style="font-size: 0.85rem;">(${product.reviewsCount} customer reviews)</span>
            </div>
            <div class="detail-price">$${product.price.toFixed(2)}</div>
          </div>

          <p class="detail-desc">${product.description}</p>

          <!-- Highlight Specs Grid -->
          <div class="detail-features">
            ${product.features
              .map(
                (f) => `
              <div class="feature-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>${f}</span>
              </div>
            `
              )
              .join("")}
          </div>

          <!-- Checkout Controls -->
          <div class="purchase-section">
            <div class="qty-selector">
              <button class="qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
              <input type="number" id="qty-input" class="qty-input" value="1" min="1" max="99" readonly>
              <button class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
            </div>

            <button class="btn-primary" id="add-to-cart-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Customer Reviews Panel -->
      <section class="reviews-panel glass-panel" style="padding: 40px; margin-top: 40px;">
        <h3 style="font-size: 1.4rem; margin-bottom: 24px;">Customer Reviews</h3>
        <div class="reviews-list">
          ${product.reviews
            .map(
              (r) => `
            <div class="review-item">
              <div class="review-author">
                <span class="author-name">${r.author}</span>
                <div class="product-rating" style="margin-bottom: 0;">
                  ${renderStars(r.rating)}
                </div>
              </div>
              <p class="review-text">${r.text}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </section>
    `;
  },

  async afterRender(params) {
    const product = store.getProductById(params.id);
    if (!product) return;

    const minusBtn = document.getElementById("qty-minus");
    const plusBtn = document.getElementById("qty-plus");
    const qtyInput = document.getElementById("qty-input");
    const addBtn = document.getElementById("add-to-cart-btn");

    if (!minusBtn || !plusBtn || !qtyInput || !addBtn) return;

    // Quantity selector: decrease
    minusBtn.addEventListener("click", () => {
      let currentVal = parseInt(qtyInput.value);
      if (currentVal > 1) {
        qtyInput.value = currentVal - 1;
      }
    });

    // Quantity selector: increase
    plusBtn.addEventListener("click", () => {
      let currentVal = parseInt(qtyInput.value);
      if (currentVal < 99) {
        qtyInput.value = currentVal + 1;
      }
    });

    // Add to cart operation
    addBtn.addEventListener("click", () => {
      const quantity = parseInt(qtyInput.value);
      store.addToCart(product, quantity);

      // Micro-animation on Add Button
      const originalContent = addBtn.innerHTML;
      addBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>Added to Cart!</span>
      `;
      addBtn.style.background = "linear-gradient(135deg, var(--color-emerald) 0%, #064e3b 100%)";
      addBtn.style.boxShadow = "0 0 20px rgba(16, 185, 129, 0.4)";

      setTimeout(() => {
        addBtn.innerHTML = originalContent;
        addBtn.style.background = "";
        addBtn.style.boxShadow = "";
        qtyInput.value = 1; // Reset qty selector
      }, 1500);
    });
  }
};

export default ProductDetail;
