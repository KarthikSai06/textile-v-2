/* =========================================================
   LUXORA TEXTILES — Products JavaScript (clean rewrite)
   ========================================================= */

'use strict';

// ─── Product Data ───
const PRODUCTS = [
  {
    id: 1,
    name: 'Ivory Silk Charmeuse',
    category: 'Silk',
    price: 4800,
    oldPrice: 6000,
    image: 'assets/images/fabric_silk.png',
    badges: ['New', 'Sale'],
    description: 'Exquisitely smooth charmeuse silk with a luminous satin finish.',
    rating: 5,
    reviews: 48,
    colors: ['#f5f0e8','#c9a96e','#1a2744','#b5614a'],
    inStock: true,
    weight: '16mm',
    width: '114cm',
    origin: 'Italy',
  },
  {
    id: 2,
    name: 'Natural Linen Weave',
    category: 'Linen',
    price: 2400,
    oldPrice: null,
    image: 'assets/images/fabric_linen.png',
    badges: ['Organic'],
    description: 'Breathable European flax linen with artisanal texture.',
    rating: 4,
    reviews: 36,
    colors: ['#e8e0d0','#7a9b7c','#1a1a2e','#b5614a'],
    inStock: true,
    weight: '185gsm',
    width: '150cm',
    origin: 'Belgium',
  },
  {
    id: 3,
    name: 'Emerald Velvet Crush',
    category: 'Velvet',
    price: 6200,
    oldPrice: null,
    image: 'assets/images/fabric_velvet.png',
    badges: ['Premium'],
    description: 'Rich 500gsm Italian velvet with deep lustrous pile.',
    rating: 5,
    reviews: 29,
    colors: ['#2d5a3d','#1a2744','#8b1a1a','#c9a96e'],
    inStock: true,
    weight: '500gsm',
    width: '140cm',
    origin: 'Italy',
  },
  {
    id: 4,
    name: 'Cloud Cotton Muslin',
    category: 'Cotton',
    price: 1800,
    oldPrice: 2200,
    image: 'assets/images/fabric_cotton.png',
    badges: ['Sale', 'Eco'],
    description: 'Ultra-soft GOTS certified organic cotton muslin.',
    rating: 4,
    reviews: 72,
    colors: ['#ffffff','#f5f0e8','#e8e0d0','#c8d8c8'],
    inStock: true,
    weight: '120gsm',
    width: '165cm',
    origin: 'India',
  },
  {
    id: 5,
    name: 'Burgundy Merino Wool',
    category: 'Wool',
    price: 5500,
    oldPrice: null,
    image: 'assets/images/fabric_wool.png',
    badges: ['New'],
    description: 'Super-fine 18.5-micron merino wool for luxury suiting.',
    rating: 5,
    reviews: 21,
    colors: ['#8b1a1a','#1a2744','#2d5a3d','#b5614a'],
    inStock: true,
    weight: '280gsm',
    width: '150cm',
    origin: 'Australia',
  },
  {
    id: 6,
    name: 'Champagne Raw Silk',
    category: 'Silk',
    price: 3900,
    oldPrice: null,
    image: 'assets/images/fabric_silk.png',
    badges: ['Limited'],
    description: 'Textured raw silk with natural slubs and subtle sheen.',
    rating: 4,
    reviews: 18,
    colors: ['#c9a96e','#e8e0d0','#b5614a','#7a9b7c'],
    inStock: false,
    weight: '14mm',
    width: '110cm',
    origin: 'China',
  },
];

// ─── State ───
let filteredProducts = [...PRODUCTS];
let activeFilters    = { category: 'All', priceMax: 10000, search: '' };

// ─── Render One Card ───
function renderProductCard(product) {
  const stars = Array.from({ length: 5 }, (_, i) =>
    `<svg width="12" height="12" fill="${i < product.rating ? '#c9a96e' : 'none'}"
      stroke="#c9a96e" stroke-width="2" viewBox="0 0 24 24">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>`
  ).join('');

  const badges = product.badges.map(b =>
    `<span class="badge ${b === 'Sale' ? 'badge-new' : 'badge-gold'}">${b}</span>`
  ).join('');

  const stockBadge = !product.inStock
    ? `<span class="badge" style="background:rgba(255,255,255,0.08);color:var(--clr-text-muted);border:1px solid var(--clr-border)">Out of Stock</span>`
    : '';

  const priceHtml = product.oldPrice
    ? `<span class="old-price">₹${product.oldPrice.toLocaleString('en-IN')}</span> ₹${product.price.toLocaleString('en-IN')}`
    : `₹${product.price.toLocaleString('en-IN')}`;

  // NOTE: All actions use data-id — no complex inline JS
  return `
    <div class="product-card tilt-card hover-sweep" data-id="${product.id}">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-card-overlay">
          <div class="product-card-actions">
            <button class="product-card-quick-view ripple-btn" data-action="quickview" data-id="${product.id}">
              Quick View
            </button>
            <button class="product-card-wishlist" data-action="wishlist" data-id="${product.id}" title="Add to Wishlist">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
        </div>
        <div class="product-card-badges">
          ${badges}${stockBadge}
        </div>
      </div>
      <div class="product-card-body">
        <p class="product-card-category">${product.category}</p>
        <h3 class="product-card-title">
          <a href="product-detail.html?id=${product.id}">${product.name}</a>
        </h3>
        <p class="product-card-desc">${product.description}</p>
        <div class="product-card-footer">
          <div class="product-card-price">
            ${priceHtml}
            <span style="font-size:0.7rem;font-weight:400;color:var(--clr-text-muted)">/mtr</span>
          </div>
          <div class="product-card-rating">
            ${stars}
            <span style="color:var(--clr-text-dim);font-size:0.7rem;margin-left:4px">(${product.reviews})</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ─── Render Grid ───
function renderProducts(list) {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const countEl = document.getElementById('products-count');

  if (!list.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:var(--space-4xl) 0">
        <svg width="64" height="64" fill="none" stroke="var(--clr-text-dim)" stroke-width="1"
          viewBox="0 0 24 24" style="margin:0 auto var(--space-md)">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <h3 style="font-family:var(--font-display);font-size:1.4rem;margin-bottom:var(--space-sm)">No products found</h3>
        <p style="color:var(--clr-text-muted)">Try adjusting your filters</p>
      </div>`;
    if (countEl) countEl.textContent = 'Showing 0 products';
    return;
  }

  grid.innerHTML = list.map(renderProductCard).join('');
  if (countEl) countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;

  initCardTilt();
}

// ─── Event Delegation for Card Actions ───
function initCardDelegation() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  grid.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id      = parseInt(btn.getAttribute('data-id'));
    const action  = btn.getAttribute('data-action');
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    if (action === 'quickview') {
      openQuickView(id);
    }
    if (action === 'wishlist') {
      // panels.js defines window.addToWishlist expecting a product object
      window.addToWishlist?.(product);
    }
    if (action === 'addcart') {
      window.addToCart?.(product);
    }
  });
}

// ─── 3D Tilt Cards ───
function initCardTilt() {
  if (window.innerWidth <= 768) return;
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -12;
      card.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

// ─── Filter Logic ───
function applyFilters() {
  filteredProducts = PRODUCTS.filter(p => {
    const catMatch    = activeFilters.category === 'All' || p.category === activeFilters.category;
    const priceMatch  = p.price <= activeFilters.priceMax;
    const q           = activeFilters.search.toLowerCase();
    const searchMatch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return catMatch && priceMatch && searchMatch;
  });
  renderProducts(filteredProducts);
}

function initFilters() {
  // Top filter bar buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilters.category = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  // Sidebar category checkboxes
  document.querySelectorAll('[data-cat-filter]').forEach(cb => {
    cb.addEventListener('change', () => {
      const checked = [...document.querySelectorAll('[data-cat-filter]:checked')].map(c => c.value);
      activeFilters.category = checked.length === 1 ? checked[0] : 'All';
      applyFilters();
    });
  });

  // Price range slider
  const priceSlider = document.getElementById('price-slider');
  const priceLabel  = document.getElementById('price-max-label');
  if (priceSlider && priceLabel) {
    // Set initial visual fill to 100%
    priceSlider.style.setProperty('--val', '100%');
    priceLabel.textContent = '₹10,000';

    priceSlider.addEventListener('input', () => {
      const val = parseInt(priceSlider.value);
      activeFilters.priceMax = val;
      priceLabel.textContent = `₹${val.toLocaleString('en-IN')}`;
      const pct = ((val - priceSlider.min) / (priceSlider.max - priceSlider.min)) * 100;
      priceSlider.style.setProperty('--val', pct + '%');
      applyFilters();
    });
  }

  // Inline search box
  const searchInput = document.getElementById('products-search');
  if (searchInput) {
    let debounce;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        activeFilters.search = searchInput.value;
        applyFilters();
      }, 300);
    });
  }

  // Sort — exposed globally for custom dropdown
  window._luxSortProducts = function(val) {
    const sorted = [...filteredProducts];
    if (val === 'price-asc')  sorted.sort((a, b) => a.price - b.price);
    if (val === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (val === 'rating')     sorted.sort((a, b) => b.rating - a.rating);
    if (val === 'newest')     sorted.sort((a, b) => b.id - a.id);
    if (val === 'default')    sorted.sort((a, b) => a.id - b.id);
    renderProducts(sorted);
  };

  // View toggle (grid / list)
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const grid = document.getElementById('products-grid');
      grid?.classList.toggle('two-col', btn.getAttribute('data-view') === 'list');
    });
  });

  // Mobile filter toggle
  const filterToggle = document.getElementById('filter-toggle');
  const sidebar      = document.querySelector('.sidebar-filters');
  if (filterToggle && sidebar) {
    filterToggle.addEventListener('click', () => {
      const open = sidebar.classList.toggle('open');
      filterToggle.textContent = open ? 'Hide Filters' : 'Filters';
    });
  }
}

// ─── Quick View Modal ───
window.openQuickView = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quick-view-modal');
  if (!modal) return;

  modal.querySelector('.qv-image').src            = product.image;
  modal.querySelector('.qv-category').textContent  = product.category;
  modal.querySelector('.qv-name').textContent      = product.name;
  modal.querySelector('.qv-desc').textContent      = product.description;
  modal.querySelector('.qv-price').textContent     = `₹${product.price.toLocaleString('en-IN')}/mtr`;

  const swatches = modal.querySelector('.qv-swatches');
  swatches.innerHTML = product.colors.map((c, i) =>
    `<button class="color-swatch ${i === 0 ? 'selected' : ''}" style="background:${c}" title="${c}"></button>`
  ).join('');

  swatches.querySelectorAll('.color-swatch').forEach(s => {
    s.addEventListener('click', () => {
      swatches.querySelectorAll('.color-swatch').forEach(x => x.classList.remove('selected'));
      s.classList.add('selected');
    });
  });

  modal.querySelector('.qv-add-cart').onclick = () => {
    const qty = parseInt(document.getElementById('qty-value')?.value || 1);
    window.addToCart?.({ ...product, qty });
    window.closeQuickView();
  };

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeQuickView = function() {
  document.getElementById('quick-view-modal')?.classList.remove('open');
  document.body.style.overflow = '';
};

function initQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (!modal) return;
  modal.querySelector('.modal-backdrop')?.addEventListener('click', window.closeQuickView);
  modal.querySelector('.modal-close')?.addEventListener('click', window.closeQuickView);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') window.closeQuickView(); });
}

// ─── Init ───
function initProductsPage() {
  if (!document.getElementById('products-grid')) return;
  renderProducts(filteredProducts);
  initFilters();
  initQuickView();
  initCardDelegation();
}

document.addEventListener('DOMContentLoaded', initProductsPage);
