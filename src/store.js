/**
 * NexCart - Centralized State Management Store
 */

const PRODUCTS = [
  {
    id: 1,
    name: "Aetheric Mechanical Keyboard",
    category: "Keyboards",
    price: 249.00,
    image: "/public/images/keyboard.png",
    rating: 4.9,
    reviewsCount: 142,
    badge: "Best Seller",
    description: "Elevate your tactile typing experience with the Aetheric Mechanical Keyboard. Featuring premium hot-swappable switches, a machined aerospace-grade aluminum chassis, and beautiful ambient neon backlighting that responds to your typing speed.",
    features: [
      "Hot-Swappable Tactile Switches",
      "Gasket Mounted Structure",
      "Tri-Mode Connectivity (2.4G/BT5.0/USB-C)",
      "Cyan/Violet Reactive Ambient Glow"
    ],
    reviews: [
      { author: "Alex K.", rating: 5, text: "Absolutely stunning. The typing feel is incredible and the glow makes my setup look insane." },
      { author: "Sarah M.", rating: 5, text: "Best keyboard I've ever owned. Very silent but satisfyingly tactile switches." },
      { author: "Linus T.", rating: 4, text: "Solid aluminum weight. A bit heavy to carry around, but it sits rock solid on my desk." }
    ]
  },
  {
    id: 2,
    name: "Lumina Ambient Desk Light",
    category: "Lighting",
    price: 89.00,
    image: "/public/images/desk_light.png",
    rating: 4.7,
    reviewsCount: 98,
    badge: "Staff Pick",
    description: "Add responsive RGB backlighting to your workspace. The Lumina Ambient Desk Light features a clean aluminum stand and custom LEDs that project soft, vibrant gradients onto your wall, helping to reduce eye strain.",
    features: [
      "16 Million Color Range",
      "Adjustable Matte-Black Aluminum Stand",
      "Dynamic Audio Syncing Sensor",
      "Smart Home Integration Support"
    ],
    reviews: [
      { author: "Marcus D.", rating: 4, text: "Easy setup, dynamic presets are gorgeous." },
      { author: "Tanya P.", rating: 5, text: "Really helps with late night coding sessions. Reduced my eye strain completely." }
    ]
  },
  {
    id: 3,
    name: "Orion Ergonomic Chair",
    category: "Furniture",
    price: 599.00,
    image: "/public/images/chair.png",
    rating: 4.8,
    reviewsCount: 83,
    badge: "Premium",
    description: "Engineered for maximum back support during long hours of work. The Orion Ergonomic Chair features high-grade breathable mesh, fully adjustable armrests, and a sleek carbon fiber chassis that merges aesthetics with orthopaedic health.",
    features: [
      "3D Adjustable Pivot Armrests",
      "Advanced Adaptive Lumbar System",
      "Carbon Fiber Reinforcement Frame",
      "135-degree Recline & Tension Adjustment"
    ],
    reviews: [
      { author: "Elena R.", rating: 5, text: "My back pain disappeared after a week. Worth every penny." },
      { author: "David B.", rating: 4, text: "High quality build. Very sturdy and highly adjustable." }
    ]
  },
  {
    id: 4,
    name: "Apex Zero Wireless Mouse",
    category: "Workspace",
    price: 149.00,
    image: "/public/images/mouse.png",
    rating: 4.9,
    reviewsCount: 115,
    badge: "High Perf",
    description: "Cut the cord with zero latency. The Apex Zero Wireless Mouse is an ultra-lightweight workspace companion featuring a beautiful honeycomb shell, precise optical sensor, and a subtle glowing cyan scroll wheel.",
    features: [
      "Ultralight Honeycomb Design (58g)",
      "PixArt 26K DPI Precision Optical Sensor",
      "Sub-Millisecond Wireless Link Tech",
      "Up to 80 Hours Continuous Battery Life"
    ],
    reviews: [
      { author: "John S.", rating: 5, text: "Super light. Feels like it's gliding on ice." },
      { author: "Vicky L.", rating: 5, text: "Excellent battery life and very fast response time." }
    ]
  },
  {
    id: 5,
    name: "Omni Desk Mat (Merino Wool)",
    category: "Workspace",
    price: 79.00,
    image: "/public/images/desk_mat.png",
    rating: 4.6,
    reviewsCount: 64,
    badge: "Minimalist",
    description: "Crafted from premium Merino wool felt, the Omni Desk Mat adds structure and warmth to any desk setup. The integrated leather accent patch prevents slippage and keeps your desk protected from scratches.",
    features: [
      "100% Premium Merino Wool Felt",
      "Integrated Tan Leather Accent Patch",
      "Naturally Spill-Resistant & Easy Clean",
      "Generous 900x400x4mm Surface Dimensions"
    ],
    reviews: [
      { author: "Chloe H.", rating: 5, text: "Feels so soft and premium. Instantly upgraded my desk photo game." },
      { author: "Tom W.", rating: 4, text: "Very nice wool quality, but keep in mind you need to lint roll it occasionally." }
    ]
  }
];

class Store {
  constructor() {
    this.products = PRODUCTS;
    this.cart = this.loadCartFromStorage();
    this.listeners = [];
    this.activeCoupon = null;
    this.coupons = {
      "NEX10": 0.10, // 10% Off
      "SUPREME20": 0.20 // 20% Off
    };
  }

  // LocalStorage Helpers
  loadCartFromStorage() {
    try {
      const saved = localStorage.getItem("nexcart_cart");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to parse cart from local storage", e);
      return [];
    }
  }

  saveCartToStorage() {
    try {
      localStorage.setItem("nexcart_cart", JSON.stringify(this.cart));
    } catch (e) {
      console.error("Failed to save cart to local storage", e);
    }
  }

  // Subscriber pattern
  subscribe(listener) {
    this.listeners.push(listener);
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => listener(this.getState()));
  }

  getState() {
    return {
      products: this.products,
      cart: this.cart,
      activeCoupon: this.activeCoupon,
      couponDiscount: this.getCouponDiscount()
    };
  }

  // Product getters
  getProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find(p => p.id === parseInt(id));
  }

  // Cart operations
  addToCart(product, quantity = 1) {
    const existingIndex = this.cart.findIndex(item => item.product.id === product.id);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({ product, quantity });
    }
    this.saveCartToStorage();
    this.notify();
  }

  updateQuantity(productId, quantity) {
    const index = this.cart.findIndex(item => item.product.id === parseInt(productId));
    if (index > -1) {
      if (quantity <= 0) {
        this.cart.splice(index, 1);
      } else {
        this.cart[index].quantity = quantity;
      }
      this.saveCartToStorage();
      this.notify();
    }
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.product.id !== parseInt(productId));
    this.saveCartToStorage();
    this.notify();
  }

  clearCart() {
    this.cart = [];
    this.activeCoupon = null;
    this.saveCartToStorage();
    this.notify();
  }

  getCartCount() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  // Pricing calculations
  getCartSubtotal() {
    return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  getCouponDiscount() {
    if (!this.activeCoupon) return 0;
    const rate = this.coupons[this.activeCoupon] || 0;
    return this.getCartSubtotal() * rate;
  }

  getShippingCost() {
    const subtotal = this.getCartSubtotal();
    if (subtotal === 0) return 0;
    // Free shipping over $150
    return subtotal >= 150 ? 0 : 15.00;
  }

  getTaxCost() {
    // 8% tax rate
    return (this.getCartSubtotal() - this.getCouponDiscount()) * 0.08;
  }

  getCartTotal() {
    const base = this.getCartSubtotal() - this.getCouponDiscount();
    return Math.max(0, base + this.getShippingCost() + this.getTaxCost());
  }

  applyCoupon(code) {
    const upperCode = code.trim().toUpperCase();
    if (this.coupons.hasOwnProperty(upperCode)) {
      this.activeCoupon = upperCode;
      this.notify();
      return { success: true, discountPercent: this.coupons[upperCode] * 100 };
    }
    return { success: false, message: "Invalid promo code" };
  }

  removeCoupon() {
    this.activeCoupon = null;
    this.notify();
  }
}

// Singleton Store instance
const store = new Store();
export default store;
