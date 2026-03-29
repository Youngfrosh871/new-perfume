/* ═══════════════════════════════════════════
   SCENTORIA — LUXURY FRAGRANCES NIGERIA
   script.js
═══════════════════════════════════════════ */

// ══════════════════════════════════════════
// PRODUCT DATA
// ══════════════════════════════════════════
const products = [
  {
    id: 0,
    brand: 'Maison Francis Kurkdjian',
    name: 'Baccarat Rouge 540',
    notes: 'Jasmine · Saffron · Amberwood',
    price: 85000,
    category: 'women',
    badge: 'bestseller',
    color: '#e8d5a3'
  },
  {
    id: 1,
    brand: 'Dior',
    name: 'Sauvage Elixir',
    notes: 'Nutmeg · Lavender · Sandalwood',
    price: 48000,
    category: 'men',
    badge: 'new',
    color: '#b8d4e8'
  },
  {
    id: 2,
    brand: 'Chanel',
    name: 'Coco Mademoiselle',
    notes: 'Orange · Rose · Patchouli',
    price: 52000,
    category: 'women',
    oldPrice: 60000,
    badge: 'sale',
    color: '#f0d5c8'
  },
  {
    id: 3,
    brand: 'Creed',
    name: 'Aventus',
    notes: 'Blackcurrant · Birch · Oakmoss',
    price: 95000,
    category: 'men',
    badge: 'bestseller',
    color: '#c8d4b8'
  },
  {
    id: 4,
    brand: 'Tom Ford',
    name: 'Oud Wood',
    notes: 'Oud · Rosewood · Cardamom',
    price: 72000,
    category: 'unisex',
    badge: '',
    color: '#d4c4a8'
  },
  {
    id: 5,
    brand: 'Xerjoff',
    name: 'Naxos',
    notes: 'Lavender · Tobacco · Honey',
    price: 110000,
    category: 'niche',
    badge: 'new',
    color: '#d4b8c8'
  },
  {
    id: 6,
    brand: 'Parfums de Marly',
    name: 'Delina',
    notes: 'Rhubarb · Rose · Musk',
    price: 68000,
    category: 'women',
    badge: '',
    color: '#e8c8d4'
  },
  {
    id: 7,
    brand: 'Initio',
    name: 'Oud for Greatness',
    notes: 'Oud · Musk · Nagarmotha',
    price: 89000,
    category: 'niche',
    badge: 'new',
    color: '#c8b8a8'
  }
];

// ══════════════════════════════════════════
// STATE
// ══════════════════════════════════════════
let cart = [];
let currentFilter = 'all';
const wishlist = new Set();

// ══════════════════════════════════════════
// SVG BOTTLE GENERATOR
// ══════════════════════════════════════════
function bottleSVG(color) {
  const id = color.replace('#', '');
  return `
    <svg viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg${id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color};stop-opacity:.9"/>
          <stop offset="100%" style="stop-color:${color};stop-opacity:.6"/>
        </linearGradient>
      </defs>
      <rect x="44" y="18" width="32" height="7" rx="2" fill="#2d1f0a"/>
      <rect x="50" y="25" width="20" height="20" rx="1" fill="#2d1f0a"/>
      <path d="M36 45 Q36 55 28 62 L24 148 Q24 158 36 158 L84 158 Q96 158 96 148 L92 62 Q84 55 84 45 Z"
            fill="url(#bg${id})"/>
      <path d="M42 62 Q44 105 45 148"
            stroke="white" stroke-width="2" fill="none" opacity=".3" stroke-linecap="round"/>
      <rect x="32" y="88" width="56" height="38" rx="1" fill="rgba(26,18,8,.65)"/>
      <text x="60" y="108" text-anchor="middle" font-family="serif"
            font-size="7" fill="#c9a96e" font-style="italic">Scentoria</text>
      <line x1="38" y1="112" x2="82" y2="112" stroke="#c9a96e" stroke-width=".5" opacity=".5"/>
      <text x="60" y="120" text-anchor="middle" font-family="sans-serif"
            font-size="4" fill="rgba(250,246,240,.6)" letter-spacing="1">EAU DE PARFUM</text>
      <rect x="22" y="156" width="76" height="6" rx="2" fill="#1a1208" opacity=".7"/>
    </svg>
  `;
}

// ══════════════════════════════════════════
// RENDER PRODUCT CARDS
// ══════════════════════════════════════════
function renderProducts() {
  const grid = document.getElementById('productGrid');

  const filtered =
    currentFilter === 'all'  ? products :
    currentFilter === 'sale' ? products.filter(p => p.oldPrice) :
                               products.filter(p => p.category === currentFilter);

  grid.innerHTML = filtered.map(p => {
    const badgeLabel =
      p.badge === 'bestseller' ? '⭐ Top Pick' :
      p.badge === 'new'        ? 'New' :
      p.badge === 'sale'       ? 'Sale' : '';

    const badgeClass =
      p.badge === 'new'  ? 'new' :
      p.badge === 'sale' ? 'sale' : '';

    return `
      <div class="product-card" data-id="${p.id}">
        <div class="product-img">
          ${p.badge ? `<span class="badge ${badgeClass}">${badgeLabel}</span>` : ''}
          ${bottleSVG(p.color)}
          <button class="wishlist-btn ${wishlist.has(p.id) ? 'active' : ''}"
                  onclick="toggleWish(event, ${p.id})">
            ${wishlist.has(p.id) ? '♥' : '♡'}
          </button>
        </div>
        <div class="product-info">
          <p class="product-brand">${p.brand}</p>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-notes">${p.notes}</p>
          <div class="product-footer">
            <div class="product-price">
              ${p.oldPrice ? `<span class="old">₦${p.oldPrice.toLocaleString()}</span>` : ''}
              ₦${p.price.toLocaleString()}
            </div>
            <button class="add-to-cart" onclick="addToCart(event, ${p.id})">+ Add</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ══════════════════════════════════════════
// FILTER BUTTONS
// ══════════════════════════════════════════
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentFilter = this.dataset.filter;
    renderProducts();
  });
});

// ══════════════════════════════════════════
// CART — ADD
// ══════════════════════════════════════════
function addToCart(e, id) {
  e.stopPropagation();
  addToCartById(id);
}

function addToCartById(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
  showToast(`${product.name} added to cart`);
}

// ══════════════════════════════════════════
// CART — UPDATE & RENDER
// ══════════════════════════════════════════
function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalItems;
  renderCart();
}

function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartFooterEl = document.getElementById('cartFooter');

  if (!cart.length) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍️</div>
        Your cart is empty
      </div>
    `;
    cartFooterEl.style.display = 'none';
    return;
  }

  cartFooterEl.style.display = 'block';

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${bottleSVG(item.color)}</div>
      <div class="cart-item-info">
        <p class="cart-item-brand">${item.brand}</p>
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">₦${item.price.toLocaleString()}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-remove" onclick="removeItem(${item.id})">✕</button>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cartTotal').textContent = `₦${total.toLocaleString()}`;
}

// ══════════════════════════════════════════
// CART — QUANTITY & REMOVE
// ══════════════════════════════════════════
function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }

  updateCart();
}

function removeItem(id) {
  cart = cart.filter(c => c.id !== id);
  updateCart();
}

// ══════════════════════════════════════════
// CART — DRAWER TOGGLE
// ══════════════════════════════════════════
function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

document.getElementById('cartBtn').addEventListener('click', toggleCart);

// ══════════════════════════════════════════
// WISHLIST
// ══════════════════════════════════════════
function toggleWish(e, id) {
  e.stopPropagation();
  const btn = e.currentTarget;

  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.textContent = '♡';
    btn.classList.remove('active');
  } else {
    wishlist.add(id);
    btn.textContent = '♥';
    btn.classList.add('active');
    showToast('Added to wishlist');
  }
}

// ══════════════════════════════════════════
// TOAST NOTIFICATION
// ══════════════════════════════════════════
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ══════════════════════════════════════════
// SCROLL TO FEATURED
// ══════════════════════════════════════════
function scrollToFeatured() {
  document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
}

// ══════════════════════════════════════════
// NEWSLETTER FORM
// ══════════════════════════════════════════
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = this.querySelector('input');
    if (input.value.trim()) {
      showToast('Thanks for subscribing! 🎉');
      input.value = '';
    }
  });

  // Also handle button click (not a real form submit)
  const subBtn = newsletterForm.querySelector('button');
  subBtn.addEventListener('click', function () {
    const input = newsletterForm.querySelector('input');
    if (input.value.trim()) {
      showToast('Thanks for subscribing! 🎉');
      input.value = '';
    } else {
      showToast('Please enter your email address');
    }
  });
}

// ══════════════════════════════════════════
// INITIALISE
// ══════════════════════════════════════════
renderProducts();
renderCart();











