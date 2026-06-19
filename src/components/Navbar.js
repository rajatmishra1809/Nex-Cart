/**
 * NexCart - Navigation Bar Component
 */

import store from "../store.js";

const Navbar = {
  init() {
    const navbarRoot = document.getElementById("navbar-root");
    if (!navbarRoot) return;

    // Render initial HTML structure
    navbarRoot.innerHTML = this.render();

    // Subscribe to global store changes to update cart badge dynamically
    store.subscribe((state) => {
      this.updateCartBadge();
    });

    // Run initial badge update
    this.updateCartBadge();
  },

  render() {
    return `
      <nav class="navbar">
        <a href="/" data-link class="nav-brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          Nex<span>Cart</span>
        </a>
        
        <ul class="nav-links">
          <li><a href="/" data-link class="nav-link" id="nav-link-home">Catalog</a></li>
          <li><a href="/cart" data-link class="nav-link" id="nav-link-cart">My Cart</a></li>
        </ul>

        <a href="/cart" data-link class="nav-cart-btn" id="nav-cart-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <span>Cart</span>
          <span class="cart-badge" id="cart-badge" style="display: none;">0</span>
        </a>
      </nav>
    `;
  },

  updateCartBadge() {
    const badge = document.getElementById("cart-badge");
    if (!badge) return;

    const count = store.getCartCount();
    if (count > 0) {
      badge.textContent = count;
      badge.style.display = "flex";
    } else {
      badge.style.display = "none";
    }
  },

  updateActiveState(pathname) {
    const homeLink = document.getElementById("nav-link-home");
    const cartLink = document.getElementById("nav-link-cart");
    const cartBtn = document.getElementById("nav-cart-btn");

    if (!homeLink || !cartLink || !cartBtn) return;

    // Reset active states
    homeLink.classList.remove("active");
    cartLink.classList.remove("active");
    cartBtn.style.borderColor = "rgba(102, 252, 241, 0.2)";
    cartBtn.style.background = "rgba(102, 252, 241, 0.1)";

    // Set active link depending on current pathname
    if (pathname === "/") {
      homeLink.classList.add("active");
    } else if (pathname === "/cart") {
      cartLink.classList.add("active");
      cartBtn.style.borderColor = "var(--color-cyan)";
      cartBtn.style.background = "rgba(102, 252, 241, 0.2)";
    }
  }
};

export default Navbar;
