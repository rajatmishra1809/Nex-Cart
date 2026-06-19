/**
 * NexCart - Home (Catalog Grid) Page Component
 */

import store from "../store.js";

const Home = {
  async render() {
    return `
      <!-- Hero Banner Section -->
      <section class="hero-section glass-panel">
        <div class="hero-text">
          <h1>Next-Gen Gear for Your <span>Ultimate Workspace</span></h1>
          <p>
            Curated premium tech accessories and office setup elements built to enhance productivity, performance, and modern design aesthetics.
          </p>
          <div class="hero-badges">
            <div class="hero-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="1" y="3" width="15" height="13"></rect>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
              </svg>
              Free Shipping Over $150
            </div>
            <div class="hero-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              2-Year Warranty Included
            </div>
          </div>
        </div>
        <!-- Right side graphic (custom animated abstract SVG icon for e-commerce tech) -->
        <div class="hero-graphic" style="display: flex; justify-content: center; align-items: center;">
          <svg width="100%" height="220" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--color-cyan)"/>
                <stop offset="100%" stop-color="var(--color-violet)"/>
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <circle cx="100" cy="100" r="60" stroke="url(#gradient1)" stroke-width="2" stroke-dasharray="10 5" filter="url(#glow)" />
            <polygon points="100,60 140,130 60,130" stroke="var(--color-cyan)" stroke-width="3" fill="rgba(69, 243, 255, 0.05)" filter="url(#glow)" />
            <circle cx="100" cy="100" r="10" fill="var(--color-pink)" filter="url(#glow)" />
          </svg>
        </div>
      </section>

      <!-- Catalog Main Header and Filtering Controllers -->
      <section class="catalog-container">
        <div class="catalog-header">
          <div class="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--text-muted);">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" id="catalog-search" placeholder="Search catalog products...">
          </div>

          <div class="filter-group">
            <button class="filter-btn active" data-category="All">All Items</button>
            <button class="filter-btn" data-category="Keyboards">Keyboards</button>
            <button class="filter-btn" data-category="Lighting">Lighting</button>
            <button class="filter-btn" data-category="Furniture">Furniture</button>
            <button class="filter-btn" data-category="Workspace">Workspace</button>
          </div>
        </div>

        <!-- Render Target Grid -->
        <div class="product-grid" id="product-grid"></div>
      </section>
    `;
  },

  async afterRender() {
    const products = store.getProducts();
    const searchInput = document.getElementById("catalog-search");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const grid = document.getElementById("product-grid");

    let activeFilter = "All";
    let searchQuery = "";

    // Stars Helper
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

    // Render Grid items helper
    const updateGrid = () => {
      const filtered = products.filter((p) => {
        const matchesCategory = activeFilter === "All" || p.category.toLowerCase() === activeFilter.toLowerCase();
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="glass-panel" style="grid-column: 1 / -1; padding: 60px; text-align: center;">
            <p style="color: var(--text-secondary); font-size: 1.1rem; margin-bottom: 8px;">No products match your search criteria.</p>
            <p style="color: var(--text-muted); font-size: 0.9rem;">Try selecting a different filter option or modifying your search.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map((p) => {
          return `
            <div class="product-card glass-panel fade-in" style="animation: fadeIn 0.4s ease forwards;">
              <div class="product-img-wrapper">
                ${p.badge ? `<span class="product-tag">${p.badge}</span>` : ""}
                <a href="/product/${p.id}" data-link>
                  <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy">
                </a>
              </div>
              <div class="product-info">
                <span class="product-category">${p.category}</span>
                <h3 class="product-title">
                  <a href="/product/${p.id}" data-link>${p.name}</a>
                </h3>
                <div class="product-rating">
                  ${renderStars(p.rating)}
                  <span class="rating-count">(${p.reviewsCount})</span>
                </div>
                <div class="product-footer">
                  <span class="product-price">$${p.price.toFixed(2)}</span>
                  <div class="product-actions">
                    <a href="/product/${p.id}" data-link class="btn-icon" title="View Details">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </a>
                    <button class="btn-icon quick-add-btn" data-id="${p.id}" title="Quick Add to Cart">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="plus-icon">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join("");

      // Bind dynamic quick add listeners after updating grid
      const addButtons = grid.querySelectorAll(".quick-add-btn");
      addButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-id");
          const product = store.getProductById(id);
          if (product) {
            store.addToCart(product, 1);

            // Play quick-add micro-animation
            const originalIcon = btn.innerHTML;
            btn.innerHTML = `
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--bg-main)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            `;
            btn.style.background = "var(--color-cyan)";
            btn.style.borderColor = "var(--color-cyan)";
            btn.style.color = "var(--bg-main)";

            setTimeout(() => {
              btn.innerHTML = originalIcon;
              btn.style.background = "";
              btn.style.borderColor = "";
              btn.style.color = "";
            }, 1000);
          }
        });
      });
    };

    // Event binding: Search input
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      updateGrid();
    });

    // Event binding: Filters
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.getAttribute("data-category");
        updateGrid();
      });
    });

    // Init Grid
    updateGrid();
  }
};

export default Home;
