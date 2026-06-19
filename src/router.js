/**
 * NexCart - Client-Side SPA Router
 */

import Navbar from "./components/Navbar.js";
import Home from "./pages/Home.js";
import ProductDetail from "./pages/ProductDetail.js";
import Cart from "./pages/Cart.js";

// Helper: Convert route path with parameters to a Regex
const pathToRegex = (path) =>
  new RegExp("^" + path.replace(/\//g, "\\/").replace(/:\w+/g, "([^/]+)") + "$");

// Helper: Extract parameters from a matched route path
const getParams = (match) => {
  if (!match.result) return {};
  const values = match.result.slice(1);
  const keys = Array.from(match.route.path.matchAll(/:(\w+)/g)).map(
    (result) => result[1]
  );
  return Object.fromEntries(keys.map((key, i) => [key, values[i]]));
};

const routes = [
  { path: "/", view: Home },
  { path: "/product/:id", view: ProductDetail },
  { path: "/cart", view: Cart }
];

export const navigateTo = (url) => {
  history.pushState(null, null, url);
  router();
};

const router = async () => {
  // Test each route for a path match
  const potentialMatches = routes.map((route) => {
    return {
      route: route,
      result: location.pathname.match(pathToRegex(route.path))
    };
  });

  let match = potentialMatches.find((potentialMatch) => potentialMatch.result !== null);

  // Fallback: If no match found, redirect to Home (404 fallback to Home)
  if (!match) {
    match = {
      route: routes[0],
      result: [location.pathname]
    };
  }

  const viewParams = getParams(match);
  const appRoot = document.getElementById("app-root");

  // Add a nice visual fade-out/fade-in transitions
  appRoot.classList.remove("fade-in");
  // Small timeout to allow css animation reset
  setTimeout(async () => {
    try {
      // Render view HTML
      appRoot.innerHTML = await match.route.view.render(viewParams);
      appRoot.classList.add("fade-in");

      // Run post-rendering scripts (add event listeners, DOM updates, etc.)
      if (match.route.view.afterRender) {
        await match.route.view.afterRender(viewParams);
      }
    } catch (error) {
      console.error("Routing Render Error:", error);
      appRoot.innerHTML = `
        <div class="glass-panel" style="padding: 40px; text-align: center; margin-top: 40px;">
          <h2 style="color: var(--color-danger); margin-bottom: 12px;">Rendering Error</h2>
          <p style="color: var(--text-secondary);">We encountered an error loading this view. Please try navigating home.</p>
          <a href="/" data-link class="btn-primary" style="display: inline-flex; margin-top: 20px;">Return to Catalog</a>
        </div>
      `;
    }
  }, 50);

  // Update active links on navigation
  Navbar.updateActiveState(location.pathname);
};

// Intercept clicks on links for SPA navigation
window.addEventListener("popstate", router);

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Global Navbar once
  Navbar.init();

  document.body.addEventListener("click", (e) => {
    // Traverse parent nodes to see if we clicked a router link
    const targetLink = e.target.closest("[data-link]");
    if (targetLink) {
      e.preventDefault();
      navigateTo(targetLink.getAttribute("href"));
    }
  });

  router();
});
