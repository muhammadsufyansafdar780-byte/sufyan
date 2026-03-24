// ---- Products Data ----
const products = [
  { id:1,  name:'Classic White Tee',      category:'men',   price:1299, oldPrice:1999, icon:'fas fa-tshirt',      image:'images/white-tee.jpg',      badge:'New',     rating:4.5, reviews:128, discount:35 },
  { id:2,  name:'Slim Fit Jeans',          category:'men',   price:2499, oldPrice:3499, icon:'fas fa-male',        image:'images/slim-jeans.jpg',      badge:'Sale',    rating:4.2, reviews:95,  discount:29 },
  { id:3,  name:'Floral Summer Dress',     category:'women', price:2999, oldPrice:4500, icon:'fas fa-female',      image:'images/floral-dress.jpg',    badge:'Trending',rating:4.7, reviews:210, discount:33 },
  { id:4,  name:'Casual Hoodie',           category:'women', price:1899, oldPrice:2800, icon:'fas fa-tshirt',      image:'images/casual-hoodie.jpg',   badge:'Hot',     rating:4.4, reviews:176, discount:32 },
  { id:5,  name:'Kids Tracksuit',          category:'kids',  price:1499, oldPrice:2200, icon:'fas fa-child',       image:'images/kids-tracksuit.jpg',  badge:'New',     rating:4.3, reviews:64,  discount:32 },
  { id:6,  name:'Boys Polo Shirt',         category:'kids',  price:899,  oldPrice:1400, icon:'fas fa-tshirt',      image:'images/boys-polo.jpg',       badge:'Sale',    rating:4.1, reviews:43,  discount:36 },
  { id:7,  name:'Formal Shirt',            category:'men',   price:1799, oldPrice:2500, icon:'fas fa-tshirt',      image:'images/formal-shirt.jpg',    badge:'Sale',    rating:4.3, reviews:107, discount:28 },
  { id:8,  name:'Summer Kurti',            category:'women', price:1599, oldPrice:2400, icon:'fas fa-female',      image:'images/summer-kurti.jpg',    badge:'Hot',     rating:4.5, reviews:189, discount:33 },
  { id:9,  name:'Kids Sneakers',           category:'kids',  price:1999, oldPrice:2800, icon:'fas fa-shoe-prints', image:'images/kids-sneakers.jpg',   badge:'New',     rating:4.4, reviews:72,  discount:29 },
  { id:10, name:'Denim Jacket',            category:'men',   price:3499, oldPrice:5000, icon:'fas fa-tshirt',      image:'images/denim-jacket.jpg',    badge:'Premium', rating:4.8, reviews:234, discount:30 },
  { id:11, name:'Girls Frock',             category:'kids',  price:1299, oldPrice:1900, icon:'fas fa-child',       image:'images/girls-frock.jpg',     badge:'New',     rating:4.2, reviews:56,  discount:32 },
  { id:12, name:'Women Abaya',             category:'women', price:2499, oldPrice:3800, icon:'fas fa-female',      image:'images/women-abaya.jpg',     badge:'Trending',rating:4.6, reviews:198, discount:34 },
];

let cart = [];
let currentFilter = 'all';
let maxPrice = 10000;
let minRating = 0;

// ---- Stars HTML ----
function starsHTML(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="fas fa-star"></i>';
    else if (i - rating < 1) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

// ---- Render Products ----
function renderProducts(filter = currentFilter) {
  currentFilter = filter;
  let filtered = filter === 'all' ? [...products] : products.filter(p => p.category === filter);
  filtered = filtered.filter(p => p.price <= maxPrice && p.rating >= minRating);

  const search = document.getElementById('search-input').value.toLowerCase();
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search));

  document.getElementById('product-count').textContent = `Showing ${filtered.length} products`;

  const grid = document.getElementById('products-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:#aaa;"><i class="fas fa-search" style="font-size:3rem;margin-bottom:1rem;display:block;"></i><p>No products found</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="openProductDetail(${typeof p.id === 'string' ? `'${p.id}'` : p.id})">
      <div class="product-img">
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
          : ''}
        <i class="${p.icon}" style="${p.image ? 'display:none' : ''}"></i>
        <span class="product-badge">${p.badge}</span>
        <span class="discount-badge">-${p.discount}%</span>
        <button class="wish-btn ${isWishlisted(p.id) ? 'wishlisted' : ''}" onclick="event.stopPropagation();toggleWishlistItem(${typeof p.id === 'string' ? `'${p.id}'` : p.id})">
          <i class="${isWishlisted(p.id) ? 'fas' : 'far'} fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="stars">${starsHTML(p.rating)} <span>(${p.reviews})</span></div>
        <div class="price-row">
          <span class="price">Rs. ${p.price.toLocaleString()}</span>
          <span class="old-price">Rs. ${p.oldPrice.toLocaleString()}</span>
        </div>
        <button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${typeof p.id === 'string' ? `'${p.id}'` : p.id})">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');

  // Update sidebar active
  document.querySelectorAll('.sidebar-box ul li').forEach(li => li.classList.remove('active-cat'));
}

// ---- Flash Sale ----
function renderFlash() {
  const flashItems = products.filter(p => p.discount >= 33).slice(0, 6);
  document.getElementById('flash-grid').innerHTML = flashItems.map(p => `
    <div class="flash-card product-card" onclick="openProductDetail(${p.id})">
      <div class="product-img">
        <i class="${p.icon}"></i>
        <span class="discount-badge">-${p.discount}%</span>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="price-row">
          <span class="price">Rs. ${p.price.toLocaleString()}</span>
          <span class="old-price">Rs. ${p.oldPrice.toLocaleString()}</span>
        </div>
        <button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})">
          <i class="fas fa-cart-plus"></i> Add
        </button>
      </div>
    </div>
  `).join('');
}

// ---- Filter ----
function filterProducts(cat) {
  renderProducts(cat);
  document.querySelectorAll('.sidebar-box ul li').forEach(li => {
    li.classList.toggle('active-cat', li.textContent.toLowerCase().includes(cat === 'all' ? 'all' : cat));
  });
}

// ---- Search ----
function searchProducts() { renderProducts(currentFilter); }

// ---- Sort ----
function sortProducts(val) {
  let filter = currentFilter === 'all' ? [...products] : products.filter(p => p.category === currentFilter);
  filter = filter.filter(p => p.price <= maxPrice && p.rating >= minRating);
  if (val === 'price-low')  filter.sort((a,b) => a.price - b.price);
  if (val === 'price-high') filter.sort((a,b) => b.price - a.price);
  if (val === 'rating')     filter.sort((a,b) => b.rating - a.rating);
  if (val === 'newest')     filter.sort((a,b) => b.id - a.id);
  document.getElementById('products-grid').innerHTML = filter.map(p => `
    <div class="product-card">
      <div class="product-img">
        <i class="${p.icon}"></i>
        <span class="product-badge">${p.badge}</span>
        <span class="discount-badge">-${p.discount}%</span>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="stars">${starsHTML(p.rating)} <span>(${p.reviews})</span></div>
        <div class="price-row">
          <span class="price">Rs. ${p.price.toLocaleString()}</span>
          <span class="old-price">Rs. ${p.oldPrice.toLocaleString()}</span>
        </div>
        <button class="add-cart-btn" onclick="addToCart(${p.id})">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

// ---- Price Filter ----
function updatePriceFilter(val) {
  maxPrice = parseInt(val);
  document.getElementById('price-val').textContent = `Rs. ${parseInt(val).toLocaleString()}`;
  renderProducts(currentFilter);
}

// ---- Rating Filter ----
function filterByRating(val) {
  minRating = parseFloat(val);
  renderProducts(currentFilter);
}

// ---- Cart ----
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const key = String(id);
  const existing = cart.find(c => c.cartKey === key);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1, cartKey: key });
  updateCart();
  toggleCart();
}

function removeFromCart(key) {
  cart = cart.filter(c => c.cartKey !== key);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('cart-count').textContent = count;
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  document.getElementById('cart-total').textContent = `Rs. ${total.toLocaleString()}`;
  const itemsEl = document.getElementById('cart-items');
  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-cart"></i><p>Your cart is empty</p></div>`;
    return;
  }
  itemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-icon">
        ${c.image ? `<img src="${c.image}" alt="${c.name}">` : `<i class="${c.icon}"></i>`}
      </div>
      <div class="cart-item-info">
        <h4>${c.name} ${c.size ? `<small style="color:#aaa">(${c.size})</small>` : ''}</h4>
        <p>Rs. ${c.price.toLocaleString()}</p>
        <div class="cart-qty-row">
          <button class="cart-qty-btn" onclick="changeCartQty('${c.cartKey}', -1)">−</button>
          <span>${c.qty}</span>
          <button class="cart-qty-btn" onclick="changeCartQty('${c.cartKey}', 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${c.cartKey}')"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');
}

function changeCartQty(key, val) {
  const item = cart.find(c => c.cartKey === key);
  if (!item) return;
  item.qty = Math.max(1, item.qty + val);
  updateCart();
}

function toggleCart() {
  document.getElementById('cart-sidebar').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
  document.body.style.overflow = document.getElementById('cart-sidebar').classList.contains('open') ? 'hidden' : '';
}

// ---- Wishlist ----
let wishlist = JSON.parse(localStorage.getItem('tv_wishlist') || '[]');

function toggleWishlistItem(id) {
  const product = products.find(p => p.id === id || p.id === String(id));
  if (!product) return;
  const idx = wishlist.findIndex(w => String(w.id) === String(id));
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showWishToast(`Removed from Wishlist`);
  } else {
    wishlist.push({ ...product });
    showWishToast(`Added to Wishlist ❤️`);
  }
  localStorage.setItem('tv_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
  renderProducts(currentFilter); // refresh heart icons
}

function isWishlisted(id) {
  return wishlist.some(w => String(w.id) === String(id));
}

function updateWishlistBadge() {
  const btn = document.querySelector('.wishlist-btn');
  if (!btn) return;
  const count = wishlist.length;
  btn.innerHTML = `<i class="fas fa-heart"></i>${count > 0 ? `<span style="background:#FF4500;color:#fff;border-radius:50%;width:18px;height:18px;font-size:0.65rem;font-weight:800;display:inline-flex;align-items:center;justify-content:center;margin-left:3px">${count}</span>` : ''}`;
}

function toggleWishlist() { openWishlist(); }

function openWishlist() {
  renderWishlist();
  document.getElementById('wish-overlay').classList.add('open');
  document.getElementById('wish-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeWishlist() {
  document.getElementById('wish-overlay').classList.remove('open');
  document.getElementById('wish-drawer').classList.remove('open');
  document.body.style.overflow = '';
}

function renderWishlist() {
  const body = document.getElementById('wish-body');
  if (wishlist.length === 0) {
    body.innerHTML = `<div style="text-align:center;padding:3rem 1rem;color:#bbb"><i class="fas fa-heart" style="font-size:3.5rem;color:#eee;display:block;margin-bottom:1rem"></i><p>Your wishlist is empty</p><button onclick="closeWishlist()" style="margin-top:1rem;background:#FF4500;color:#fff;border:none;padding:0.7rem 1.5rem;border-radius:8px;font-family:'Poppins',sans-serif;font-weight:600;cursor:pointer">Browse Products</button></div>`;
    return;
  }
  body.innerHTML = wishlist.map(p => `
    <div style="display:flex;gap:1rem;align-items:center;padding:0.9rem;background:#fafafa;border-radius:10px;margin-bottom:0.8rem;border:1px solid #f0f0f0">
      <div style="width:60px;height:60px;background:linear-gradient(135deg,#fff0eb,#ffe0d0);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;color:#FF4500;flex-shrink:0;overflow:hidden">
        ${p.image ? `<img src="${p.image}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">` : `<i class="${p.icon}"></i>`}
      </div>
      <div style="flex:1">
        <h4 style="font-size:0.88rem;font-weight:600;color:#222;margin-bottom:2px">${p.name}</h4>
        <span style="color:#FF4500;font-weight:700;font-size:0.9rem">Rs. ${p.price.toLocaleString()}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.4rem">
        <button onclick="addToCart(${typeof p.id === 'string' ? `'${p.id}'` : p.id});closeWishlist()" style="background:#FF4500;color:#fff;border:none;padding:0.4rem 0.8rem;border-radius:6px;font-size:0.78rem;font-weight:600;cursor:pointer;font-family:'Poppins',sans-serif"><i class="fas fa-cart-plus"></i> Add</button>
        <button onclick="toggleWishlistItem(${typeof p.id === 'string' ? `'${p.id}'` : p.id})" style="background:none;border:1px solid #eee;padding:0.4rem 0.8rem;border-radius:6px;font-size:0.78rem;color:#e74c3c;cursor:pointer;font-family:'Poppins',sans-serif"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

function showWishToast(msg) {
  let t = document.getElementById('wish-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'wish-toast';
    t.style.cssText = 'position:fixed;bottom:90px;left:50%;transform:translateX(-50%) translateY(20px);background:#222;color:#fff;padding:0.6rem 1.4rem;border-radius:50px;font-size:0.85rem;font-weight:500;opacity:0;transition:all 0.3s;z-index:9999;white-space:nowrap;font-family:Poppins,sans-serif';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1';
  t.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(20px)'; }, 2000);
}
function goToCheckout() {
  if (cart.length === 0) return;
  localStorage.setItem('tv_cart', JSON.stringify(cart));
  window.location.href = 'checkout.html';
}

function checkout() { goToCheckout(); }

function closeModal() { document.getElementById('modal-overlay').classList.remove('open'); }

function placeOrder(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.innerHTML = 'Placing Order... <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;

  const data = {
    name:    document.getElementById('order-name').value,
    phone:   document.getElementById('order-phone').value,
    address: document.getElementById('order-address').value,
    payment: document.getElementById('order-payment').value,
    items: cart,
    total: cart.reduce((sum, c) => sum + c.price * c.qty, 0)
  };

  fetch('http://localhost:5000/order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(() => {
    btn.innerHTML = 'Order Placed! <i class="fas fa-check"></i>';
    btn.style.background = '#27ae60';
    cart = [];
    updateCart();
    setTimeout(() => {
      closeModal();
      btn.innerHTML = 'Place Order <i class="fas fa-check"></i>';
      btn.style.background = '';
      btn.disabled = false;
      e.target.reset();
      alert('Thank you! Your order has been placed. We will contact you soon.');
    }, 2000);
  })
  .catch(() => {
    btn.innerHTML = 'Failed! Try Again <i class="fas fa-times"></i>';
    btn.style.background = '#e74c3c';
    btn.disabled = false;
    setTimeout(() => { btn.innerHTML = 'Place Order <i class="fas fa-check"></i>'; btn.style.background = ''; }, 3000);
  });
}

// ---- Countdown Timer ----
function startCountdown() {
  let time = 2 * 60 * 60; // 2 hours
  setInterval(() => {
    time--;
    const h = String(Math.floor(time / 3600)).padStart(2,'0');
    const m = String(Math.floor((time % 3600) / 60)).padStart(2,'0');
    const s = String(time % 60).padStart(2,'0');
    document.getElementById('countdown').textContent = `${h}:${m}:${s}`;
    if (time <= 0) time = 2 * 60 * 60;
  }, 1000);
}

const descriptions = {
  men:   'Premium quality men\'s clothing crafted for comfort and style. Perfect for casual and formal occasions.',
  women: 'Elegant women\'s fashion designed to keep you stylish and comfortable throughout the day.',
  kids:  'Soft, durable and colorful kids clothing made with child-safe materials for all-day comfort.',
};

let selectedSize = '';
let detailQty = 1;
let currentProductId = null;

// ---- Recently Viewed ----
function addToRecentlyViewed(product) {
  let rv = JSON.parse(localStorage.getItem('tv_recent') || '[]');
  rv = rv.filter(p => String(p.id) !== String(product.id));
  rv.unshift({ id: product.id, name: product.name, price: product.price, oldPrice: product.oldPrice, image: product.image, icon: product.icon, discount: product.discount, rating: product.rating });
  localStorage.setItem('tv_recent', JSON.stringify(rv.slice(0, 8)));
}

function renderRecentlyViewed() {
  const rv = JSON.parse(localStorage.getItem('tv_recent') || '[]');
  const section = document.getElementById('recently-viewed-section');
  const grid = document.getElementById('recently-viewed-grid');
  if (!rv.length || !section) return;
  section.style.display = '';
  grid.innerHTML = rv.map(p => `
    <div class="flash-card product-card" onclick="openProductDetail(${typeof p.id === 'string' ? `'${p.id}'` : p.id})">
      <div class="product-img">
        ${p.image ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">` : ''}
        <i class="${p.icon}" style="${p.image ? 'display:none' : ''}"></i>
        <span class="discount-badge">-${p.discount}%</span>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="price-row">
          <span class="price">Rs. ${p.price.toLocaleString()}</span>
          <span class="old-price">Rs. ${p.oldPrice.toLocaleString()}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- Open Product Detail (new page) ----
function openProductDetail(id) {
  const p = products.find(pr => String(pr.id) === String(id));
  if (p) addToRecentlyViewed(p);
  window.location.href = `product.html?id=${id}`;
}

function selectSize(btn, size) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedSize = size;
}

function changeQty(val) {
  detailQty = Math.max(1, detailQty + val);
  document.getElementById('detail-qty').textContent = detailQty;
}

function addToCartFromDetail() {
  if (!selectedSize) { alert('Please select a size'); return; }
  const p = products.find(pr => pr.id === currentProductId || pr._id === currentProductId);
  const key = `${p.id}-${selectedSize}`;
  const existing = cart.find(c => c.cartKey === key);
  if (existing) existing.qty += detailQty;
  else cart.push({ ...p, qty: detailQty, size: selectedSize, cartKey: key });
  updateCart();
  closeProductModal();
  setTimeout(() => toggleCart(), 300);
}

// ---- SALE / HERO BANNER (Admin se manage) ----
function loadHeroBanner() {
  const sale = JSON.parse(localStorage.getItem('tv_sale') || 'null');
  if (sale && sale.active) {
    document.getElementById('hero-tag').textContent   = sale.tag || 'Special Sale';
    document.getElementById('hero-title').innerHTML   = `Up to <span>${sale.discount}% OFF</span>`;
    document.getElementById('hero-subtitle').textContent = sale.subtitle || 'Limited time offer!';
  }
  // else default text already in HTML
}

// ---- ADS DATA (Managed from Admin panel) ----
let ads = JSON.parse(localStorage.getItem('tv_ads') || 'null') || [
  {
    id: 1,
    text: '🇵🇰 23 March Pakistan Day Sale!',
    subtext: 'Celebrate with up to 50% OFF on all Pakistani brands',
    btnText: 'Shop Sale',
    link: '#products-section',
    bg: 'linear-gradient(135deg, #01411C, #006400)',
    image: '',
    active: true,
  },
  {
    id: 2,
    text: 'Sitara Meel — Premium Fabrics',
    subtext: 'Lawn, Khaddar & Chiffon — New Collection 2026',
    btnText: 'Explore Now',
    link: '#products-section',
    bg: 'linear-gradient(135deg, #8B0000, #c0392b)',
    image: '',
    active: true,
  },
  {
    id: 3,
    text: 'Interloop — Comfort Wear',
    subtext: 'Socks, Innerwear & Casual — Best Quality Guaranteed',
    btnText: 'Shop Now',
    link: '#products-section',
    bg: 'linear-gradient(135deg, #1a237e, #3949ab)',
    image: '',
    active: true,
  },
];

let adsCurrent = 0;
let adsTimer = null;

function renderAds() {
  const activeAds = ads.filter(a => a.active);
  const banner = document.getElementById('ads-banner');
  const track  = document.getElementById('ads-track');
  const dots   = document.getElementById('ads-dots');

  if (!activeAds.length) { banner.classList.add('hidden'); return; }
  banner.classList.remove('hidden');

  track.innerHTML = activeAds.map(ad => `
    <div class="ads-slide" style="background:${ad.bg}" onclick="adsClick('${ad.link}')">
      ${ad.image ? `<img src="${ad.image}" alt="ad">` : ''}
      <div class="ads-slide-content">
        <div class="ads-slide-text">
          <h3>${ad.text}</h3>
          <p>${ad.subtext}</p>
        </div>
        <button class="ads-slide-btn">${ad.btnText}</button>
      </div>
    </div>
  `).join('');

  dots.innerHTML = activeAds.map((_, i) =>
    `<div class="ads-dot ${i === 0 ? 'active' : ''}" onclick="goToAd(${i})"></div>`
  ).join('');

  adsCurrent = 0;
  startAdsTimer(activeAds.length);
}

function goToAd(index) {
  const activeAds = ads.filter(a => a.active);
  adsCurrent = index;
  document.getElementById('ads-track').style.transform = `translateX(-${index * 100}%)`;
  document.querySelectorAll('.ads-dot').forEach((d, i) => d.classList.toggle('active', i === index));
  startAdsTimer(activeAds.length);
}

function startAdsTimer(total) {
  clearInterval(adsTimer);
  if (total <= 1) return;
  adsTimer = setInterval(() => {
    adsCurrent = (adsCurrent + 1) % total;
    goToAd(adsCurrent);
  }, 4000);
}

function adsClick(link) {
  if (link.startsWith('#')) {
    const el = document.getElementById(link.replace('#',''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else if (link === '#kids') { filterProducts('kids'); document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' }); }
  } else if (link) {
    window.location.href = link;
  }
}
window.addEventListener('scroll', () => {
  document.querySelector('.header').style.boxShadow = window.scrollY > 10 ? '0 4px 15px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.08)';
});

// ---- Load products from backend (if running) ----
async function loadFromBackend() {
  try {
    const res = await fetch('http://localhost:5000/api/products', { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data && data.length > 0) {
      // Backend is running — replace local products with backend data
      products.length = 0;
      data.forEach(p => {
        products.push({
          id: p._id,
          _id: p._id,
          name: p.name,
          category: p.category,
          price: p.price,
          oldPrice: p.oldPrice || p.price,
          icon: 'fas fa-tshirt',
          image: p.images?.[0] ? `http://localhost:5000${p.images[0]}` : null,
          badge: p.badge || 'New',
          rating: p.rating || 4.0,
          reviews: p.reviews || 0,
          discount: p.discount || 0,
          description: p.description,
          sizes: p.sizes,
        });
      });
      renderProducts();
      renderFlash();
    }
  } catch (e) {
    // Backend not running — keep local products
  }
}

// ---- Notifications ----
function loadNotifications() {
  const ids = JSON.parse(localStorage.getItem('tv_order_ids') || '[]');
  const seen = JSON.parse(localStorage.getItem('tv_notif_seen') || '[]');
  const bell = document.getElementById('notif-bell');
  if (!bell || !ids.length) return;

  // Fetch latest status for recent orders
  ids.slice(0, 5).forEach(async orderId => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/track/${orderId}`, { signal: AbortSignal.timeout(2000) });
      if (!res.ok) return;
      const order = await res.json();
      const key = `${orderId}-${order.status}`;
      if (!seen.includes(key)) {
        addNotif({ orderId, status: order.status, key });
      }
    } catch(_) {}
  });
}

let notifList = JSON.parse(localStorage.getItem('tv_notifs') || '[]');

function addNotif(n) {
  const seen = JSON.parse(localStorage.getItem('tv_notif_seen') || '[]');
  if (seen.includes(n.key)) return;
  notifList.unshift({ ...n, time: new Date().toISOString() });
  notifList = notifList.slice(0, 20);
  localStorage.setItem('tv_notifs', JSON.stringify(notifList));
  updateNotifBadge();
}

function updateNotifBadge() {
  const seen = JSON.parse(localStorage.getItem('tv_notif_seen') || '[]');
  const unread = notifList.filter(n => !seen.includes(n.key)).length;
  const badge = document.getElementById('notif-badge');
  if (badge) { badge.textContent = unread; badge.style.display = unread > 0 ? 'flex' : 'none'; }
}

function toggleNotifPanel() {
  const panel = document.getElementById('notif-panel');
  const overlay = document.getElementById('notif-overlay');
  if (!panel) return;
  const isOpen = panel.classList.toggle('open');
  if (overlay) overlay.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
  if (isOpen) {
    renderNotifPanel();
    const seen = notifList.map(n => n.key);
    localStorage.setItem('tv_notif_seen', JSON.stringify(seen));
    updateNotifBadge();
  }
}

function renderNotifPanel() {
  const body = document.getElementById('notif-body');
  if (!body) return;
  const statusLabels = { placed:'Order Placed', confirmed:'Order Confirmed', processing:'Being Packed', shipped:'Order Shipped', delivered:'Order Delivered', cancelled:'Order Cancelled' };
  const statusIcons  = { placed:'fa-shopping-bag', confirmed:'fa-check', processing:'fa-cog', shipped:'fa-truck', delivered:'fa-home', cancelled:'fa-times' };
  if (!notifList.length) {
    body.innerHTML = '<div style="text-align:center;padding:2rem;color:#bbb"><i class="fas fa-bell" style="font-size:2.5rem;display:block;margin-bottom:0.8rem"></i><p>No notifications yet</p></div>';
    return;
  }
  body.innerHTML = notifList.map(n => `
    <div style="display:flex;gap:0.8rem;padding:0.9rem 1rem;border-bottom:1px solid #f5f5f5;cursor:pointer" onclick="window.location.href='track.html?id=${n.orderId}'">
      <div style="width:38px;height:38px;border-radius:50%;background:#fff5f2;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#FF4500">
        <i class="fas ${statusIcons[n.status] || 'fa-bell'}"></i>
      </div>
      <div style="flex:1">
        <p style="font-size:0.85rem;font-weight:600;color:#222;margin:0 0 2px">${statusLabels[n.status] || n.status}</p>
        <p style="font-size:0.78rem;color:#888;margin:0">Order: <strong>${n.orderId}</strong></p>
        <p style="font-size:0.72rem;color:#bbb;margin:2px 0 0">${new Date(n.time).toLocaleString('en-PK',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</p>
      </div>
    </div>
  `).join('');
}

// ---- Init ----
renderProducts();
renderFlash();
renderAds();
loadHeroBanner();
startCountdown();
updateCart();
updateWishlistBadge();
loadFromBackend();
renderRecentlyViewed();
loadNotifications();
updateNotifBadge();

// ---- Contact Form ----
function submitContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
    btn.style.background = '#27ae60';
    e.target.reset();
    setTimeout(() => {
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1500);
}

// ---- Bottom Nav ----
function bottomNav(tab) {
  document.querySelectorAll('.bnav-item').forEach(b => b.classList.remove('active'));
  document.getElementById(`bnav-${tab}`).classList.add('active');

  if (tab === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (tab === 'categories') {
    document.getElementById('cat-overlay').classList.add('open');
    document.getElementById('cat-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  } else if (tab === 'cart') {
    document.getElementById('cart-overlay').classList.add('open');
    document.getElementById('cart-sidebar').classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('bnav-home').classList.add('active');
    document.getElementById('bnav-cart').classList.remove('active');
  } else if (tab === 'account') {
    document.getElementById('acc-overlay').classList.add('open');
    document.getElementById('acc-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeDrawer() {
  document.getElementById('cat-overlay').classList.remove('open');
  document.getElementById('cat-drawer').classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('bnav-home').classList.add('active');
  document.getElementById('bnav-categories').classList.remove('active');
}

function closeAccDrawer() {
  document.getElementById('acc-overlay').classList.remove('open');
  document.getElementById('acc-drawer').classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('bnav-home').classList.add('active');
  document.getElementById('bnav-account').classList.remove('active');
}

function selectCat(cat) {
  filterProducts(cat);
  closeDrawer();
  document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
}

// Sync cart badge with bottom nav
const _origUpdateCart = updateCart;
updateCart = function() {
  _origUpdateCart();
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('bnav-cart-count').textContent = count;
  document.getElementById('bnav-cart-count').style.display = count > 0 ? 'flex' : 'none';
};
