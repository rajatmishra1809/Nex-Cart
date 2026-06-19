# 🛒 NexCart - Modular Vanilla JS E-Commerce Catalog

A production-ready, high-performance **Single Page Application (SPA)** built entirely with native Vanilla JavaScript. This project serves as a comprehensive Web Development Capstone, showcasing advanced frontend concepts like client-side routing, global state management, code modularity, and runtime performance optimization without reliance on external libraries or frameworks.

---

##  Core Architectural Features

* **Client-Side Routing**: Custom lightweight history-based router that intercepts browser requests to seamlessly update the view container (`#app-root`) without triggers for hard page reloads.
* **Centralized State Management**: A unified `store.js` layer acting as the single source of truth for handling core mock products and global cart management synchronized with client browser threads.
* **Persistent Cart Logic**: Automatically offloads and reconciles cart mutations directly with `window.localStorage` to protect customer selections during active browsing sessions.
* **Optimized Rendering Engine**: Implements lazy-loading asset tags (`loading="lazy"`) alongside strict dynamic component isolation to ensure ultra-low Time-to-Interactive (TTI) benchmarks.
* **Production Rewrite Fail-safe**: Bundles optimized rewrite rule matrix flags (`vercel.json`) explicitly designed to safeguard deep routes against standard `404 Not Found` deployment refresh drops.

---

##  Project Directory Map

Structure your local workplace or workspace folder exactly as follows:

```text
ecommerce-capstone/
│
├── public/
│   └── images/              # Optimized product catalog assets
├── src/
│   ├── components/
│   │   └── Navbar.js        # Global navigation shell component
│   ├── pages/
│   │   ├── Home.js          # Catalog directory shell & grid map
│   │   ├── ProductDetail.js # Complex individual item dynamic page
│   │   └── Cart.js          # Client transaction checkout deck
│   ├── router.js            # Core Client-Side SPA routing engine
│   └── store.js             # Data mutations & global application memory
│
├── index.html               # Main base HTML node gateway
├── style.css                # Layout components & typography guidelines
└── vercel.json              # Vercel-specific routing fallback asset
