// ============================================
// PRODUCT DATA (Real images from Unsplash)
// ============================================
const PRODUCTS = [
  {
    id: 1,
    name: "Hydrating Face Cream",
    desc: "Deep moisture for dry skin",
    price: 180,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80"
  },
  {
    id: 2,
    name: "Clay Face Mask",
    desc: "Purifying mask for oily skin",
    price: 150,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=80"
  },
  {
    id: 3,
    name: "Vitamin C Serum",
    desc: "Brightening serum for glow",
    price: 220,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80"
  },
  {
    id: 4,
    name: "Night Repair Cream",
    desc: "Overnight rejuvenation",
    price: 250,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80"
  },
  {
    id: 5,
    name: "Exfoliating Scrub",
    desc: "Gentle daily exfoliant",
    price: 130,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80"
  },
  {
    id: 6,
    name: "Sheet Mask Set",
    desc: "5-pack hydrating masks",
    price: 120,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80"
  }
];

// ============================================
// CART STATE
// ============================================
let cart = JSON.parse(localStorage.getItem('glowCart')) || [];

function saveCart() {
  localStorage.setItem('glowCart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  toggleCart(); // Open cart on add
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// ============================================
// UI UPDATES
// ============================================
function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  if (countEl) {
    countEl.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
  }

  if (itemsEl) {
    if (cart.length === 0) {
      itemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    } else {
      itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="price">P${item.price}</div>
            <div class="cart-item-qty">
              <button onclick="changeQty(${item.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
        </div>
      `).join('');
    }
  }

  if (totalEl) {
    totalEl.textContent = `P${getCartTotal().toFixed(2)}`;
  }
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer) {
    drawer.classList.toggle('open');
  }
}

// ============================================
// WHATSAPP ORDER
// ============================================
function sendWhatsAppOrder() {
  if (cart.length === 0) {
    alert('Your cart is empty. Add some products first.');
    return;
  }

  const phone = '26777429103'; // Botswana country code + number

  let message = '🛍️ *Glow It Up Order*%0A%0A';
  cart.forEach(item => {
    message += `• ${item.name} x${item.qty} — P${item.price * item.qty}%0A`;
  });
  message += `%0A*Total: P${getCartTotal().toFixed(2)}*%0A%0A`;
  message += `Please confirm availability and pickup/delivery in Selebi Phikwe.`;

  const url = `https://wa.me/${phone}?text=${message}`;
  window.open(url, '_blank');
}

// ============================================
// RENDER PRODUCTS
// ============================================
function renderProducts(containerId, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const list = limit ? PRODUCTS.slice(0, limit) : PRODUCTS;

  container.innerHTML = list.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="price">P${p.price}</div>
        <button class="add-to-cart" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

// ============================================
// SCROLL-DRIVEN HERO VIDEO
// ============================================
function initScrollVideo() {
  const video = document.getElementById('heroVideo');
  const hero = document.getElementById('hero');
  if (!video || !hero) return;

  // Scroll-driven blur + playback position
  window.addEventListener('scroll', () => {
    const rect = hero.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -rect.top / rect.height));

    // Blur increases as you scroll down
    video.style.filter = `blur(${2 + progress * 6}px)`;

    // Scrub video based on scroll (only if duration is known)
    if (video.duration && isFinite(video.duration)) {
      video.currentTime = progress * video.duration * 0.5;
    }
  });
}

// ============================================
// BLURRED SLIDESHOW (scroll-driven)
// ============================================
const SLIDESHOW_IMAGES = [
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=80',
  'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1600&q=80',
  'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1600&q=80',
  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1600&q=80'
];

let currentSlide = 0;

function initSlideshow() {
  const bg = document.getElementById('slideshowBg');
  if (!bg) return;

  bg.style.backgroundImage = `url('${SLIDESHOW_IMAGES[0]}')`;

  // Change image on scroll
  window.addEventListener('scroll', () => {
    const section = document.getElementById('slideshow');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -rect.top / rect.height));

    const idx = Math.floor(progress * SLIDESHOW_IMAGES.length);
    if (idx < SLIDESHOW_IMAGES.length && idx !== currentSlide) {
      currentSlide = idx;
      bg.style.backgroundImage = `url('${SLIDESHOW_IMAGES[idx]}')`;
    }
  });
}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  // Render products based on page
  if (document.getElementById('featuredGrid')) {
    renderProducts('featuredGrid', 3);
  }
  if (document.getElementById('shopGrid')) {
    renderProducts('shopGrid');
  }

  // Scroll effects
  initScrollVideo();
  initSlideshow();

  // Close cart when clicking outside
  document.addEventListener('click', (e) => {
    const drawer = document.getElementById('cartDrawer');
    const toggle = e.target.closest('.cart-toggle');
    if (drawer && drawer.classList.contains('open') && !drawer.contains(e.target) && !toggle) {
      drawer.classList.remove('open');
    }
  });
});
