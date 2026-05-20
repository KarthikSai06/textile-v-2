/* =========================================================
   LUXORA TEXTILES — Search, Cart & Wishlist Panels
   ========================================================= */

'use strict';

/* ─── Product Catalog (global, for search on every page) ─── */
const SEARCH_PRODUCTS = [
  { id:1, name:'Ivory Silk Charmeuse',  category:'Silk',   price:4800, image:'assets/images/fabric_silk.png'    },
  { id:2, name:'Natural Linen Weave',   category:'Linen',  price:2400, image:'assets/images/fabric_linen.png'   },
  { id:3, name:'Emerald Velvet Crush',  category:'Velvet', price:6200, image:'assets/images/fabric_velvet.png'  },
  { id:4, name:'Cloud Cotton Muslin',   category:'Cotton', price:1800, image:'assets/images/fabric_cotton.png'  },
  { id:5, name:'Burgundy Merino Wool',  category:'Wool',   price:5500, image:'assets/images/fabric_wool.png'    },
  { id:6, name:'Champagne Raw Silk',    category:'Silk',   price:3900, image:'assets/images/fabric_silk.png'    },
];

/* ─── Persistent State ─── */
let luxCart     = JSON.parse(localStorage.getItem('luxora_cart')     || '[]');
let luxWishlist = JSON.parse(localStorage.getItem('luxora_wishlist') || '[]');

function saveState() {
  localStorage.setItem('luxora_cart',     JSON.stringify(luxCart));
  localStorage.setItem('luxora_wishlist', JSON.stringify(luxWishlist));
}

/* ─── Badge Sync ─── */
function syncCartBadge() {
  const total = luxCart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.nav-cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

function syncWishlistBadge() {
  document.querySelectorAll('.nav-wish-count').forEach(el => {
    el.textContent = luxWishlist.length;
    el.style.display = luxWishlist.length > 0 ? 'flex' : 'none';
  });
}

/* ─── Inject Panel HTML ─── */
function injectPanels() {
  document.body.insertAdjacentHTML('beforeend', `
    <!-- Drawer Backdrop -->
    <div class="drawer-backdrop" id="drawer-backdrop"></div>

    <!-- ═══ SEARCH OVERLAY ═══ -->
    <div class="search-overlay" id="search-overlay" role="dialog" aria-label="Search">
      <div class="search-overlay-inner">
        <button class="search-close" id="search-close" title="Close">
          <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <p class="search-eyebrow">
          <span class="search-eyebrow-line"></span>
          Search Fabrics
        </p>

        <div class="search-input-wrap">
          <svg class="search-icon" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            id="search-overlay-input"
            class="search-overlay-input"
            placeholder="Search silk, velvet, linen..."
            autocomplete="off"
            spellcheck="false"
          >
          <button class="search-clear" id="search-clear" style="display:none" title="Clear">✕</button>
        </div>

        <div class="search-tags">
          <span class="search-tag" data-tag="Silk">Silk</span>
          <span class="search-tag" data-tag="Linen">Linen</span>
          <span class="search-tag" data-tag="Velvet">Velvet</span>
          <span class="search-tag" data-tag="Cotton">Cotton</span>
          <span class="search-tag" data-tag="Wool">Wool</span>
        </div>

        <div class="search-results" id="search-results">
          <p class="search-hint">Start typing to discover our premium fabrics…</p>
        </div>
      </div>
    </div>

    <!-- ═══ CART DRAWER ═══ -->
    <div class="side-drawer" id="cart-drawer" role="dialog" aria-label="Cart">
      <div class="drawer-header">
        <div>
          <h3 class="drawer-title">
            <svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            Your Cart
          </h3>
          <p class="drawer-count" id="cart-drawer-count">0 items</p>
        </div>
        <button class="drawer-close" id="cart-close" title="Close">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <div class="drawer-body" id="cart-body"></div>
      <div class="drawer-footer" id="cart-footer"></div>
    </div>

    <!-- ═══ WISHLIST DRAWER ═══ -->
    <div class="side-drawer" id="wishlist-drawer" role="dialog" aria-label="Wishlist">
      <div class="drawer-header">
        <div>
          <h3 class="drawer-title">
            <svg width="17" height="17" fill="#c9a96e" stroke="#c9a96e" stroke-width="2" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            Wishlist
          </h3>
          <p class="drawer-count" id="wishlist-drawer-count">0 saved</p>
        </div>
        <button class="drawer-close" id="wishlist-close" title="Close">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <div class="drawer-body" id="wishlist-body"></div>
      <div class="drawer-footer" id="wishlist-footer"></div>
    </div>
  `);
}

/* ─── Open / Close ─── */
let activeDrawer = null;

function openDrawer(id) {
  if (activeDrawer && activeDrawer !== id) {
    document.getElementById(activeDrawer)?.classList.remove('open');
  }
  const el = document.getElementById(id);
  const bd = document.getElementById('drawer-backdrop');
  el?.classList.add('open');
  bd?.classList.add('open');
  document.body.style.overflow = 'hidden';
  activeDrawer = id;
}

function closeAllDrawers() {
  document.querySelectorAll('.side-drawer').forEach(d => d.classList.remove('open'));
  document.getElementById('drawer-backdrop')?.classList.remove('open');
  document.body.style.overflow = '';
  activeDrawer = null;
}

window.closeDrawer = function(id) {
  document.getElementById(id)?.classList.remove('open');
  document.getElementById('drawer-backdrop')?.classList.remove('open');
  document.body.style.overflow = '';
  activeDrawer = null;
};

function openSearch() {
  closeAllDrawers();
  document.getElementById('search-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('search-overlay-input')?.focus(), 250);
}

window.closeSearch = function() {
  document.getElementById('search-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
};

/* ─── CART RENDER ─── */
function renderCart() {
  const body   = document.getElementById('cart-body');
  const footer = document.getElementById('cart-footer');
  const count  = document.getElementById('cart-drawer-count');
  if (!body) return;

  const totalQty = luxCart.reduce((s, i) => s + i.qty, 0);
  if (count) count.textContent = `${totalQty} item${totalQty !== 1 ? 's' : ''}`;

  if (!luxCart.length) {
    body.innerHTML = `
      <div class="drawer-empty">
        <div class="drawer-empty-icon">
          <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </div>
        <p class="drawer-empty-title">Your cart is empty</p>
        <p class="drawer-empty-sub">Explore our collections and add fabrics you love</p>
        <a href="products.html" class="btn btn-primary" style="margin-top:1.5rem;padding:11px 28px;font-size:0.78rem"
           onclick="window.closeDrawer('cart-drawer')">Browse Fabrics</a>
      </div>`;
    if (footer) footer.innerHTML = '';
    return;
  }

  body.innerHTML = luxCart.map(item => `
    <div class="drawer-item" data-id="${item.id}">
      <div class="drawer-item-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="drawer-item-info">
        <p class="drawer-item-cat">${item.category}</p>
        <p class="drawer-item-name">${item.name}</p>
        <p class="drawer-item-price">₹${item.price.toLocaleString('en-IN')}/mtr</p>
        <div class="drawer-item-row">
          <div class="drawer-qty">
            <button class="drawer-qty-btn" onclick="updateCartQty(${item.id},-1)">−</button>
            <span class="drawer-qty-val">${item.qty}m</span>
            <button class="drawer-qty-btn" onclick="updateCartQty(${item.id},1)">+</button>
          </div>
          <span class="drawer-item-subtotal">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
        </div>
      </div>
      <button class="drawer-remove" onclick="removeFromCart(${item.id})" title="Remove item">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
        </svg>
      </button>
    </div>
  `).join('');

  const subtotal = luxCart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping  = subtotal >= 5000 ? 0 : 299;
  const total     = subtotal + shipping;

  if (footer) footer.innerHTML = `
    <div class="drawer-footer-inner">
      <div class="drawer-footer-lines">
        <div class="drawer-footer-row">
          <span>Subtotal</span>
          <span>₹${subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="drawer-footer-row muted">
          <span>Shipping</span>
          <span>${shipping === 0 ? '<span style="color:var(--clr-sage)">Free ✓</span>' : '₹' + shipping}</span>
        </div>
        ${shipping > 0 ? `<p class="drawer-free-ship">Add ₹${(5000 - subtotal).toLocaleString('en-IN')} more for free shipping</p>` : ''}
      </div>
      <div class="drawer-footer-total">
        <span>Total</span>
        <span>₹${total.toLocaleString('en-IN')}</span>
      </div>
      <button class="btn btn-primary ripple-btn" style="width:100%;justify-content:center"
        onclick="window.LuxoraUI?.showToast('Coming Soon','Checkout launches with the backend','info')">
        Proceed to Checkout
        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
      <button onclick="window.closeDrawer('cart-drawer')"
        style="width:100%;text-align:center;padding:10px;font-size:0.78rem;color:var(--clr-text-muted);background:none;border:none;cursor:none;margin-top:6px;transition:color 0.2s"
        onmouseover="this.style.color='var(--clr-gold)'" onmouseout="this.style.color='var(--clr-text-muted)'">
        Continue Shopping →
      </button>
    </div>`;
}

/* ─── CART ACTIONS ─── */
window.addToCart = function(product) {
  const existing = luxCart.find(i => i.id === product.id);
  if (existing) {
    existing.qty = Math.min(existing.qty + (product.qty || 1), 50);
  } else {
    luxCart.push({ id: product.id, name: product.name, category: product.category,
                   price: product.price, image: product.image, qty: product.qty || 1 });
  }
  saveState();
  syncCartBadge();
  renderCart();
  openDrawer('cart-drawer');
  window.LuxoraUI?.showToast('Added to Cart', `${product.name} added successfully`, 'success');
};

window.removeFromCart = function(id) {
  luxCart = luxCart.filter(i => i.id !== id);
  saveState();
  syncCartBadge();
  renderCart();
};

window.updateCartQty = function(id, delta) {
  const item = luxCart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, Math.min(50, item.qty + delta));
  saveState();
  syncCartBadge();
  renderCart();
};

/* ─── WISHLIST RENDER ─── */
function renderWishlist() {
  const body   = document.getElementById('wishlist-body');
  const footer = document.getElementById('wishlist-footer');
  const count  = document.getElementById('wishlist-drawer-count');
  if (!body) return;

  if (count) count.textContent = `${luxWishlist.length} saved`;
  syncWishlistBadge();

  if (!luxWishlist.length) {
    body.innerHTML = `
      <div class="drawer-empty">
        <div class="drawer-empty-icon" style="color:var(--clr-terra-light)">
          <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
        <p class="drawer-empty-title">No saved items yet</p>
        <p class="drawer-empty-sub">Click the ♡ on any fabric to save it here</p>
        <a href="products.html" class="btn btn-outline" style="margin-top:1.5rem;padding:11px 28px;font-size:0.78rem"
           onclick="window.closeDrawer('wishlist-drawer')">Browse Fabrics</a>
      </div>`;
    if (footer) footer.innerHTML = '';
    return;
  }

  body.innerHTML = luxWishlist.map(item => `
    <div class="drawer-item" data-id="${item.id}">
      <div class="drawer-item-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="drawer-item-info">
        <p class="drawer-item-cat">${item.category}</p>
        <p class="drawer-item-name">${item.name}</p>
        <p class="drawer-item-price">₹${item.price.toLocaleString('en-IN')}/mtr</p>
        <button class="drawer-move-to-cart" onclick="moveWishToCart(${item.id})">
          <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          Move to Cart
        </button>
      </div>
      <button class="drawer-remove" onclick="removeFromWishlist(${item.id})" title="Remove">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
        </svg>
      </button>
    </div>
  `).join('');

  if (footer) footer.innerHTML = `
    <div class="drawer-footer-inner">
      <button class="btn btn-primary" style="width:100%;justify-content:center" onclick="moveAllWishToCart()">
        Move All to Cart
        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
      <button onclick="clearWishlist()"
        style="width:100%;text-align:center;padding:10px;font-size:0.75rem;color:var(--clr-text-dim);background:none;border:none;cursor:none;margin-top:6px;transition:color 0.2s"
        onmouseover="this.style.color='var(--clr-terra-light)'" onmouseout="this.style.color='var(--clr-text-dim)'">
        Clear Wishlist
      </button>
    </div>`;
}

/* ─── WISHLIST ACTIONS ─── */
window.addToWishlist = function(product) {
  if (luxWishlist.find(i => i.id === product.id)) {
    window.LuxoraUI?.showToast('Already Saved', `${product.name} is already in your wishlist`, 'info');
    renderWishlist();
    openDrawer('wishlist-drawer');
    return;
  }
  luxWishlist.push({ id: product.id, name: product.name, category: product.category,
                     price: product.price, image: product.image });
  saveState();
  syncWishlistBadge();
  renderWishlist();
  openDrawer('wishlist-drawer');
  window.LuxoraUI?.showToast('Saved to Wishlist', `${product.name} added`, 'info');
};

window.removeFromWishlist = function(id) {
  luxWishlist = luxWishlist.filter(i => i.id !== id);
  saveState();
  syncWishlistBadge();
  renderWishlist();
};

window.moveWishToCart = function(id) {
  const item = luxWishlist.find(i => i.id === id);
  if (!item) return;
  removeFromWishlist(id);
  window.addToCart(item);
};

window.moveAllWishToCart = function() {
  const items = [...luxWishlist];
  luxWishlist = [];
  saveState();
  syncWishlistBadge();
  items.forEach(i => {
    const ex = luxCart.find(c => c.id === i.id);
    if (ex) ex.qty++;
    else luxCart.push({ ...i, qty: 1 });
  });
  saveState();
  syncCartBadge();
  renderWishlist();
  renderCart();
  window.closeDrawer('wishlist-drawer');
  openDrawer('cart-drawer');
  window.LuxoraUI?.showToast('All Moved!', `${items.length} items added to cart`, 'success');
};

window.clearWishlist = function() {
  luxWishlist = [];
  saveState();
  syncWishlistBadge();
  renderWishlist();
};

/* ─── SEARCH ─── */
function renderSearchResults(query) {
  const resultsEl = document.getElementById('search-results');
  const clearBtn  = document.getElementById('search-clear');
  if (!resultsEl) return;

  if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';

  if (!query.trim()) {
    resultsEl.innerHTML = `<p class="search-hint">Start typing to discover our premium fabrics…</p>`;
    return;
  }

  const q = query.toLowerCase();
  const matches = SEARCH_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );

  if (!matches.length) {
    resultsEl.innerHTML = `
      <div class="search-no-results">
        <svg width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <p>No results for "<strong>${query}</strong>"</p>
        <span>Try: silk, linen, velvet, cotton or wool</span>
      </div>`;
    return;
  }

  resultsEl.innerHTML = `
    <p class="search-results-label">${matches.length} result${matches.length !== 1 ? 's' : ''} found</p>
    <div class="search-results-grid">
      ${matches.map(p => `
        <a href="product-detail.html?id=${p.id}" class="search-result-card" onclick="window.closeSearch()">
          <div class="search-result-img">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
          </div>
          <div class="search-result-info">
            <p class="search-result-cat">${p.category}</p>
            <p class="search-result-name">${p.name}</p>
            <p class="search-result-price">₹${p.price.toLocaleString('en-IN')}<span>/mtr</span></p>
          </div>
          <div class="search-result-arrow">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
        </a>
      `).join('')}
    </div>
    <div style="text-align:center;margin-top:2rem">
      <a href="products.html" class="btn btn-outline" style="padding:10px 32px;font-size:0.78rem"
         onclick="window.closeSearch()">View All Products →</a>
    </div>`;
}

/* ─── Wire Nav Icon Buttons ─── */
function wireNavButtons() {
  // Grab all icon buttons inside .nav-actions (order: search=0, wishlist=1, cart=2)
  const iconBtns = document.querySelectorAll('.nav-actions .nav-icon-btn');

  // Search button (index 0)
  if (iconBtns[0]) {
    iconBtns[0].addEventListener('click', openSearch);
  }

  // Wishlist button (index 1) — add wish count badge dynamically
  if (iconBtns[1]) {
    iconBtns[1].style.position = 'relative';
    const wBadge = document.createElement('span');
    wBadge.className = 'nav-wish-count nav-cart-count';
    wBadge.style.display = 'none';
    wBadge.style.background = 'var(--clr-terra)';
    iconBtns[1].appendChild(wBadge);
    iconBtns[1].addEventListener('click', () => {
      renderWishlist();
      openDrawer('wishlist-drawer');
    });
  }

  // Cart button (index 2)
  if (iconBtns[2]) {
    iconBtns[2].addEventListener('click', () => {
      renderCart();
      openDrawer('cart-drawer');
    });
  }

  // Backdrop click → close drawers
  document.getElementById('drawer-backdrop')?.addEventListener('click', closeAllDrawers);

  // Close buttons
  document.getElementById('cart-close')?.addEventListener('click',     () => window.closeDrawer('cart-drawer'));
  document.getElementById('wishlist-close')?.addEventListener('click', () => window.closeDrawer('wishlist-drawer'));
  document.getElementById('search-close')?.addEventListener('click',   window.closeSearch);

  // Search input live
  const si = document.getElementById('search-overlay-input');
  let debounce;
  si?.addEventListener('input', e => {
    clearTimeout(debounce);
    debounce = setTimeout(() => renderSearchResults(e.target.value), 180);
  });

  // Clear button
  document.getElementById('search-clear')?.addEventListener('click', () => {
    if (si) { si.value = ''; si.focus(); }
    renderSearchResults('');
  });

  // Tag pills
  document.querySelectorAll('.search-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      if (si) si.value = tag.getAttribute('data-tag');
      renderSearchResults(tag.getAttribute('data-tag'));
    });
  });

  // Escape to close anything
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (activeDrawer) closeAllDrawers();
    window.closeSearch();
  });
}

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', () => {
  injectPanels();
  wireNavButtons();
  syncCartBadge();
  syncWishlistBadge();
  renderCart();
  renderWishlist();

  // Patch LuxoraUI.updateCartCount so legacy inline onclick still works
  const patchInterval = setInterval(() => {
    if (!window.LuxoraUI) return;
    clearInterval(patchInterval);
    window.LuxoraUI.updateCartCount = function(delta) { syncCartBadge(); };
  }, 50);
});

/* ─── Expose to global scope ─── */
window.openDrawer     = openDrawer;
window.openSearch     = openSearch;
window.renderCart     = renderCart;
window.renderWishlist = renderWishlist;
// Alias so products.js can call wishlist without circular reference
window._wishlistAdd   = window.addToWishlist;
window._panelsLoaded  = true;
