/* ===== Comercializadora MIAU — Catálogo App ===== */

// ─── Default product data ───
const DEFAULT_PRODUCTS = [
  { id: 1, name: "Espejo Con Luz", category: "Belleza", price: 160, description: "Espejo Con Luz", image: "images/IMG-20260607-WA0036.jpg", createdAt: Date.now() },
  { id: 2, name: "Tablero Pizarrón", category: "Oficina", price: 120, description: "Tablero Pizarrón", image: "images/IMG-20260607-WA0037.jpg", createdAt: Date.now() },
  { id: 3, name: "Cámara para auto DVR", category: "Accesorios", price: 150, description: "Cámara para auto (Vehicle Blackbox DVR)", image: "images/IMG-20260607-WA0038.jpg", createdAt: Date.now() },
  { id: 4, name: "Masajeador", category: "Salud", price: 390, description: "Masajeador", image: "images/IMG-20260607-WA0039.jpg", createdAt: Date.now() },
  { id: 5, name: "Lámpara Con Aspas", category: "Hogar", price: 200, description: "Lámpara Con Aspas", image: "images/IMG-20260607-WA0040.jpg", createdAt: Date.now() },
  { id: 6, name: "Extensión / Regleta", category: "Hogar", price: 120, description: "Extensión/Regleta amarilla (Power socket)", image: "images/IMG-20260607-WA0041.jpg", createdAt: Date.now() },
  { id: 7, name: "Vaso Capibara", category: "Hogar", price: 60, description: "Vaso Capibara", image: "images/IMG-20260607-WA0042.jpg", createdAt: Date.now() },
  { id: 8, name: "Termo Futbol", category: "Hogar", price: 170, description: "Termo Futbol", image: "images/IMG-20260607-WA0043.jpg", createdAt: Date.now() },
  { id: 9, name: "Repetidor WiFi", category: "Tecnología", price: 190, description: "Repetidor WiFi", image: "images/IMG-20260607-WA0044.jpg", createdAt: Date.now() },
  { id: 10, name: "Cinta doble cara", category: "Hogar", price: 30, description: "Cinta doble cara", image: "images/IMG-20260607-WA0045.jpg", createdAt: Date.now() },
  { id: 11, name: "Lámpara de ventilador RGB", category: "Hogar", price: 370, description: "Lámpara de ventilador (Blanco+RGB)", image: "images/IMG-20260607-WA0046.jpg", createdAt: Date.now() },
  { id: 12, name: "Secadora Multifuncional", category: "Belleza", price: 240, description: "Secadora Multifuncional", image: "images/IMG-20260607-WA0047.jpg", createdAt: Date.now() },
  { id: 13, name: "Ventilador Humidificador", category: "Hogar", price: 220, description: "Ventilador Humidificador", image: "images/IMG-20260607-WA0048.jpg", createdAt: Date.now() },
  { id: 14, name: "Secadora", category: "Belleza", price: 230, description: "Secadora", image: "images/IMG-20260607-WA0049.jpg", createdAt: Date.now() },
  { id: 15, name: "Lámpara Aspas Abatibles", category: "Hogar", price: 340, description: "Lámpara Aspas Abatibles", image: "images/IMG-20260607-WA0050.jpg", createdAt: Date.now() },
  { id: 16, name: "Pistola Masajeadora", category: "Salud", price: 350, description: "Pistola Masajeadora", image: "images/IMG-20260607-WA0051.jpg", createdAt: Date.now() },
  { id: 17, name: "Set de Herramientas 46pzs", category: "Herramientas", price: 150, description: "Set de Herramientas 46pzs", image: "images/IMG-20260607-WA0052.jpg", createdAt: Date.now() },
  { id: 18, name: "Lámpara esfera de cristal", category: "Hogar", price: 90, description: "Lámpara esfera de cristal", image: "images/IMG-20260607-WA0053.jpg", createdAt: Date.now() },
  { id: 19, name: "Cinta doble cara", category: "Hogar", price: 30, description: "Cinta doble cara", image: "images/IMG-20260607-WA0054.jpg", createdAt: Date.now() },
  { id: 20, name: "Purificador de Agua", category: "Hogar", price: 170, description: "Purificador de Agua", image: "images/IMG-20260607-WA0055.jpg", createdAt: Date.now() },
  { id: 21, name: "Ventilador Cinnamoroll / My Melody", category: "Accesorios", price: 75, description: "Ventilador Cinnamoroll / My Melody", image: "images/IMG-20260607-WA0056.jpg", createdAt: Date.now() },
  { id: 22, name: "Capibara peluche con mochila", category: "Juguetes", price: 190, description: "Capibara peluche con mochila", image: "images/IMG-20260607-WA0057.jpg", createdAt: Date.now() },
  { id: 23, name: "Soquet Portalámparas Con Control", category: "Hogar", price: 125, description: "Soquet Portalámparas Con Control", image: "images/IMG-20260607-WA0058.jpg", createdAt: Date.now() },
  { id: 24, name: "Teclado Gaming Iluminado", category: "Tecnología", price: 230, description: "Teclado Gaming Iluminado", image: "images/IMG-20260607-WA0059.jpg", createdAt: Date.now() },
  { id: 25, name: "Rizadora", category: "Belleza", price: 200, description: "Rizadora", image: "images/IMG-20260607-WA0060.jpg", createdAt: Date.now() },
  { id: 26, name: "Lámpara recargable", category: "Hogar", price: 200, description: "Lámpara recargable", image: "images/IMG-20260607-WA0061.jpg", createdAt: Date.now() },
  { id: 27, name: "Cable multi entradas", category: "Tecnología", price: 50, description: "Cable multi entradas", image: "images/IMG-20260607-WA0062.jpg", createdAt: Date.now() },
  { id: 28, name: "Trapos microfibra", category: "Hogar", price: 30, description: "Trapos microfibra", image: "images/IMG-20260607-WA0063.jpg", createdAt: Date.now() },
  { id: 29, name: "Batidora", category: "Cocina", price: 130, description: "Batidora", image: "images/IMG-20260607-WA0064.jpg", createdAt: Date.now() },
  { id: 30, name: "Lámpara tipo Minero", category: "Herramientas", price: 50, description: "Lámpara tipo Minero", image: "images/IMG-20260607-WA0065.jpg", createdAt: Date.now() },
  { id: 31, name: "Power Socket Multicontacto", category: "Hogar", price: 140, description: "Power Socket Multicontacto", image: "images/IMG-20260607-WA0066.jpg", createdAt: Date.now() },
  { id: 32, name: "Teclado con mouse", category: "Tecnología", price: 160, description: "Teclado con mouse", image: "images/IMG-20260607-WA0067.jpg", createdAt: Date.now() },
  { id: 33, name: "Cargador Para Auto Con Luz", category: "Accesorios", price: 180, description: "Cargador Para Auto Con Luz", image: "images/IMG-20260607-WA0068.jpg", createdAt: Date.now() },
  { id: 34, name: "Luz de Ambientación Auto", category: "Accesorios", price: 160, description: "Luz de Ambientación Auto", image: "images/IMG-20260607-WA0069.jpg", createdAt: Date.now() },
  { id: 35, name: "Crepe Maker", category: "Cocina", price: 340, description: "Máquina para crepas", image: "images/IMG-20260607-WA0070.jpg", createdAt: Date.now() },
  { id: 36, name: "Dispensador de agua", category: "Hogar", price: 110, description: "Dispensador de agua", image: "images/IMG-20260607-WA0071.jpg", createdAt: Date.now() },
  { id: 37, name: "Espejo con luz plegable", category: "Belleza", price: 120, description: "Espejo con luz plegable", image: "images/IMG-20260607-WA0072.jpg", createdAt: Date.now() },
  { id: 38, name: "Vaso Happy Mini-Cool", category: "Hogar", price: 90, description: "Vaso Happy Mini-Cool", image: "images/IMG-20260607-WA0073.jpg", createdAt: Date.now() },
  { id: 39, name: "Ventilador de cuello", category: "Accesorios", price: 100, description: "Ventilador de cuello", image: "images/IMG-20260607-WA0074.jpg", createdAt: Date.now() },
  { id: 40, name: "Báscula personal", category: "Salud", price: 180, description: "Báscula personal", image: "images/IMG-20260607-WA0075.jpg", createdAt: Date.now() },
  { id: 41, name: "Organizador para baño", category: "Hogar", price: 300, description: "Organizador para baño", image: "images/IMG-20260607-WA0076.jpg", createdAt: Date.now() },
  { id: 42, name: "Llaveros capibara", category: "Accesorios", price: 90, description: "Llaveros capibara", image: "images/IMG-20260607-WA0077.jpg", createdAt: Date.now() },
  { id: 43, name: "Letrero LED Matrix", category: "Tecnología", price: 500, description: "Letrero LED Matrix", image: "images/IMG-20260607-WA0078.jpg", createdAt: Date.now() },
  { id: 44, name: "Reloj despertador con cargador", category: "Tecnología", price: 200, description: "Reloj despertador con Wireless Charger", image: "images/IMG-20260607-WA0079.jpg", createdAt: Date.now() },
  { id: 45, name: "Power Bank 10000mAh", category: "Tecnología", price: 190, description: "Power Bank 10000mAh", image: "images/IMG-20260607-WA0080.jpg", createdAt: Date.now() },
  { id: 46, name: "WiFi Repeater", category: "Tecnología", price: 190, description: "WiFi Repeater 1200Mbps", image: "images/IMG-20260607-WA0081.jpg", createdAt: Date.now() },
  { id: 47, name: "Reflector Solar", category: "Hogar", price: 250, description: "Reflector Solar", image: "images/IMG-20260607-WA0082.jpg", createdAt: Date.now() },
  { id: 48, name: "Lámpara Solar", category: "Hogar", price: 220, description: "Lámpara Solar LED-1288", image: "images/IMG-20260607-WA0083.jpg", createdAt: Date.now() },
  { id: 49, name: "Sandwich Maker", category: "Cocina", price: 330, description: "Sandwich Maker Sonifer", image: "images/IMG-20260607-WA0084.jpg", createdAt: Date.now() },
  { id: 50, name: "Mini lámpara llavero", category: "Accesorios", price: 45, description: "Keychain Light", image: "images/IMG-20260607-WA0085.jpg", createdAt: Date.now() },
  { id: 51, name: "Letrero LED Matrix Largo", category: "Tecnología", price: 460, description: "Letrero LED Matrix Largo", image: "images/IMG-20260607-WA0086.jpg", createdAt: Date.now() }
];

// ─── State ───
let products = [];
let cart = [];
let isAdmin = false;
let activeCategory = "Todos";
let deleteTargetId = null;
let pendingImageData = null;
let currentDetailId = null;

const ADMIN_USER = "admin";
const ADMIN_PASS = "miau2026";
const PHONE = "527712153349";

// ─── Init ───
document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  loadCart();
  renderAll();
  bindEvents();
  setupScrollEffects();
});

// ─── Persistence ───
function loadProducts() {
  const saved = localStorage.getItem("miau_products_v4");
  if (saved) { try { products = JSON.parse(saved); } catch { products = [...DEFAULT_PRODUCTS]; saveProducts(); } }
  else { products = [...DEFAULT_PRODUCTS]; saveProducts(); }
}
function saveProducts() { localStorage.setItem("miau_products_v4", JSON.stringify(products)); }

function loadCart() {
  const saved = localStorage.getItem("miau_cart");
  if (saved) { try { cart = JSON.parse(saved); } catch { cart = []; } }
  updateCartBadge();
}
function saveCart() { localStorage.setItem("miau_cart", JSON.stringify(cart)); updateCartBadge(); }

function getNextId() { return products.length ? Math.max(...products.map(p => p.id)) + 1 : 1; }

function formatPrice(price) { return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(price); }

// ─── Render All ───
function renderAll() { renderNewArrivals(); renderCategories(); renderProducts(); updateStats(); }

// ─── Categories ───
function getCategories() { return ["Todos", ...new Set(products.map(p => p.category))]; }

function renderCategories() {
  const c = document.getElementById("category-tabs");
  c.innerHTML = getCategories().map(cat => `
    <button class="category-tab ${cat === activeCategory ? 'active' : ''}" data-category="${cat}">
      ${cat === "Todos" ? "🏠 Todos" : cat}
    </button>`).join("");
  c.querySelectorAll(".category-tab").forEach(btn => {
    btn.addEventListener("click", () => { activeCategory = btn.dataset.category; renderCategories(); renderProducts(); });
  });
}

// ─── New Arrivals ───
function renderNewArrivals() {
  const track = document.getElementById("arrivals-track");
  if (!track) return;
  const recent = [...products].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 8);
  if (!recent.length) { track.innerHTML = '<div class="new-arrivals__empty">No hay productos aún</div>'; return; }
  track.innerHTML = recent.map(p => `
    <div class="arrival-card" onclick="showDetail(${p.id})">
      <div class="arrival-card__image-wrap">
        <img src="${p.image}" alt="${p.name}" class="arrival-card__image" loading="lazy">
        <span class="arrival-card__new-badge">Nuevo</span>
      </div>
      <div class="arrival-card__body">
        <div class="arrival-card__category">${p.category}</div>
        <h3 class="arrival-card__name">${p.name}</h3>
        <div class="arrival-card__price">${formatPrice(p.price)}</div>
      </div>
    </div>`).join("");
}

// ─── Products ───
function getFilteredProducts() {
  let f = activeCategory === "Todos" ? [...products] : products.filter(p => p.category === activeCategory);
  const q = document.getElementById("search-input").value.toLowerCase().trim();
  if (q) f = f.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  const s = document.getElementById("sort-select").value;
  switch (s) {
    case "price-asc": f.sort((a, b) => a.price - b.price); break;
    case "price-desc": f.sort((a, b) => b.price - a.price); break;
    case "name-asc": f.sort((a, b) => a.name.localeCompare(b.name)); break;
    case "name-desc": f.sort((a, b) => b.name.localeCompare(a.name)); break;
    case "newest": f.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); break;
  }
  return f;
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  const filtered = getFilteredProducts();
  document.getElementById("products-count").innerHTML = `Mostrando <strong>${filtered.length}</strong> producto${filtered.length !== 1 ? 's' : ''}`;

  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 20px;"><div style="font-size:4rem;margin-bottom:16px;">🔍</div><h3 style="font-family:var(--font-display);font-size:1.3rem;color:var(--text);margin-bottom:8px;">No se encontraron productos</h3><p style="color:var(--text-muted);font-size:0.95rem;">Intenta con otra búsqueda o categoría</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => `
    <article class="product-card reveal" style="animation-delay:${i * 0.05}s;" id="product-card-${p.id}">
      ${isAdmin ? `<div class="product-card__admin-overlay">
        <button class="product-card__admin-btn product-card__admin-btn--edit" onclick="editProduct(${p.id})" title="Editar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        </button>
        <button class="product-card__admin-btn product-card__admin-btn--delete" onclick="confirmDelete(${p.id})" title="Eliminar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
        </button>
      </div>` : ''}
      <div class="product-card__image-wrap" onclick="showDetail(${p.id})" style="cursor:pointer;">
        <img src="${p.image}" alt="${p.name}" class="product-card__image" loading="lazy">
        <span class="product-card__category-badge">${p.category}</span>
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name" onclick="showDetail(${p.id})" style="cursor:pointer;">${p.name}</h3>
        <p class="product-card__desc" onclick="showDetail(${p.id})" style="cursor:pointer;">${p.description}</p>
        <div class="product-card__footer">
          <div class="product-card__price">${formatPrice(p.price)} <small>MXN</small></div>
          <div class="product-card__buttons">
            <button class="product-card__add-btn" onclick="quickAddToCart(${p.id})" title="Agregar al carrito">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
            </button>
            <button class="product-card__wa-btn" onclick="directWhatsApp(${p.id})" title="Compra directa por WhatsApp">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </button>
          </div>
        </div>
      </div>
    </article>`).join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".product-card.reveal").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 60);
    });
  });
}

function updateStats() { animateCounter(document.getElementById("stat-products"), 0, products.length, 1000); }

function animateCounter(el, start, end, dur) {
  const t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

// ─── Detail Modal ───
function showDetail(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  currentDetailId = id;
  document.getElementById("detail-image").src = p.image;
  document.getElementById("detail-image").alt = p.name;
  document.getElementById("detail-category").textContent = p.category;
  document.getElementById("detail-name").textContent = p.name;
  document.getElementById("detail-desc").textContent = p.description;
  document.getElementById("detail-price").textContent = formatPrice(p.price);
  document.getElementById("detail-qty").value = 1;
  const msg = encodeURIComponent(`Hola, me interesa: ${p.name} - ${formatPrice(p.price)}`);
  document.getElementById("detail-whatsapp").href = `https://wa.me/${PHONE}?text=${msg}`;
  openModal("detail-modal");
}

function directWhatsApp(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const msg = encodeURIComponent(`Hola, me interesa comprar: ${p.name} - ${formatPrice(p.price)}`);
  window.open(`https://wa.me/${PHONE}?text=${msg}`, "_blank");
}

// ═══════════════════════════════════════════
// ─── CART SYSTEM ───
// ═══════════════════════════════════════════
function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  const total = cart.reduce((s, item) => s + item.qty, 0);
  if (total > 0) { badge.style.display = "flex"; badge.textContent = total; }
  else { badge.style.display = "none"; }
}

function quickAddToCart(id) {
  addToCart(id, 1);
  showToast("Producto agregado al carrito 🛒", "success");
}

function addToCart(id, qty) {
  const existing = cart.find(c => c.productId === id);
  if (existing) { existing.qty += qty; }
  else { cart.push({ productId: id, qty }); }
  saveCart();
}

function updateCartItemQty(productId, delta) {
  const item = cart.find(c => c.productId === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { cart = cart.filter(c => c.productId !== productId); }
  saveCart();
  renderCartModal();
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.productId !== productId);
  saveCart();
  renderCartModal();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCartModal();
  showToast("Carrito vaciado", "");
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const p = products.find(x => x.id === item.productId);
    return total + (p ? p.price * item.qty : 0);
  }, 0);
}

function renderCartModal() {
  const container = document.getElementById("cart-items-container");
  const footer = document.getElementById("cart-footer");

  if (!cart.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__icon">🛒</div>
        <h3 class="cart-empty__title">Tu carrito está vacío</h3>
        <p class="cart-empty__text">Explora el catálogo y agrega los productos que te gusten</p>
      </div>`;
    footer.style.display = "none";
    return;
  }

  container.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.productId);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" class="cart-item__image">
        <div class="cart-item__info">
          <div class="cart-item__name">${p.name}</div>
          <div class="cart-item__price">${formatPrice(p.price)} × ${item.qty} = <strong>${formatPrice(p.price * item.qty)}</strong></div>
        </div>
        <div class="cart-item__controls">
          <div class="cart-item__qty">
            <button class="cart-item__qty-btn" onclick="updateCartItemQty(${p.id}, -1)">−</button>
            <div class="cart-item__qty-val">${item.qty}</div>
            <button class="cart-item__qty-btn" onclick="updateCartItemQty(${p.id}, 1)">+</button>
          </div>
          <button class="cart-item__remove" onclick="removeFromCart(${p.id})" title="Quitar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
          </button>
        </div>
      </div>`;
  }).join("");

  document.getElementById("cart-total").textContent = formatPrice(getCartTotal());
  footer.style.display = "block";
}

function sendCartByWhatsApp() {
  if (!cart.length) return;
  let msg = "🛒 *PEDIDO — Comercializadora MIAU*\n\n";
  cart.forEach(item => {
    const p = products.find(x => x.id === item.productId);
    if (p) msg += `• ${p.name} × ${item.qty} — ${formatPrice(p.price * item.qty)}\n`;
  });
  msg += `\n💰 *Total: ${formatPrice(getCartTotal())}*\n\nQuedo en espera de confirmación. ¡Gracias!`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ─── Admin ───
function handleLogin(e) {
  e.preventDefault();
  if (document.getElementById("login-user").value.trim() === ADMIN_USER && document.getElementById("login-pass").value === ADMIN_PASS) {
    isAdmin = true; document.body.classList.add("admin-mode"); document.getElementById("admin-bar").classList.add("active");
    closeModal("login-modal"); document.getElementById("login-form").reset(); document.getElementById("login-error").classList.remove("show");
    renderProducts(); showToast("Bienvenido, Administrador 👋", "success");
  } else { document.getElementById("login-error").classList.add("show"); }
}
function handleLogout() {
  isAdmin = false; document.body.classList.remove("admin-mode"); document.getElementById("admin-bar").classList.remove("active");
  renderProducts(); showToast("Sesión cerrada", "");
}

// ─── Image Form ───
function resetImageForm() {
  pendingImageData = null;
  const pa = document.getElementById("image-preview-area"), ua = document.getElementById("file-upload-area");
  pa.innerHTML = ""; pa.style.display = "none"; ua.style.display = "block";
  document.getElementById("product-image").value = "";
}

function showImagePreview(src) {
  const pa = document.getElementById("image-preview-area"), ua = document.getElementById("file-upload-area");
  pa.innerHTML = `<div class="image-preview-card"><img src="${src}" alt="Vista previa" class="image-preview-card__img"><div class="image-preview-card__actions"><button type="button" class="image-preview-card__btn image-preview-card__btn--change" id="change-image-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> Cambiar</button><button type="button" class="image-preview-card__btn image-preview-card__btn--remove" id="remove-image-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> Quitar</button></div></div>`;
  pa.style.display = "block"; ua.style.display = "none";
  document.getElementById("change-image-btn").addEventListener("click", () => document.getElementById("product-image").click());
  document.getElementById("remove-image-btn").addEventListener("click", () => { pendingImageData = "removed"; resetImageForm(); });
}

function handleImageUpload(e) {
  const file = e.target.files[0]; if (!file) return;
  if (!file.type.startsWith("image/")) { showToast("Solo se permiten imágenes", "error"); return; }
  if (file.size > 5 * 1024 * 1024) { showToast("Máximo 5MB", "error"); return; }
  const r = new FileReader();
  r.onload = ev => { pendingImageData = ev.target.result; showImagePreview(ev.target.result); };
  r.readAsDataURL(file);
}

// ─── Product CRUD ───
function openAddProduct() {
  document.getElementById("product-modal-title").textContent = "Agregar Producto";
  document.getElementById("product-submit-btn").textContent = "Guardar Producto";
  document.getElementById("product-form").reset();
  document.getElementById("product-edit-id").value = "";
  pendingImageData = null; resetImageForm();
  openModal("product-modal");
}

function editProduct(id) {
  const p = products.find(x => x.id === id); if (!p) return;
  document.getElementById("product-modal-title").textContent = "Editar Producto";
  document.getElementById("product-submit-btn").textContent = "Actualizar Producto";
  document.getElementById("product-edit-id").value = p.id;
  document.getElementById("product-name").value = p.name;
  document.getElementById("product-category").value = p.category;
  document.getElementById("product-price").value = p.price;
  document.getElementById("product-desc").value = p.description;
  pendingImageData = null;
  if (p.image) showImagePreview(p.image); else resetImageForm();
  openModal("product-modal");
}

function handleProductSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById("product-edit-id").value;
  const name = document.getElementById("product-name").value.trim();
  const category = document.getElementById("product-category").value;
  const price = parseFloat(document.getElementById("product-price").value);
  const desc = document.getElementById("product-desc").value.trim();
  if (!name || !category || isNaN(price)) { showToast("Completa los campos obligatorios", "error"); return; }

  if (editId) {
    const p = products.find(x => x.id === parseInt(editId));
    if (p) {
      p.name = name; p.category = category; p.price = price; p.description = desc;
      if (pendingImageData && pendingImageData !== "removed") p.image = pendingImageData;
      else if (pendingImageData === "removed") p.image = "assets/img/home-decor.png";
      saveProducts(); renderAll(); closeModal("product-modal"); showToast("Producto actualizado ✅", "success");
    }
  } else {
    let image = "assets/img/home-decor.png";
    if (pendingImageData && pendingImageData !== "removed") image = pendingImageData;
    products.push({ id: getNextId(), name, category, price, description: desc, image, createdAt: Date.now() });
    saveProducts(); renderAll(); closeModal("product-modal"); showToast("Producto agregado 🎉", "success");
  }
  pendingImageData = null;
}

function confirmDelete(id) {
  const p = products.find(x => x.id === id); if (!p) return;
  deleteTargetId = id; document.getElementById("delete-product-name").textContent = p.name;
  openModal("delete-modal");
}

function executeDelete() {
  if (deleteTargetId === null) return;
  products = products.filter(p => p.id !== deleteTargetId);
  cart = cart.filter(c => c.productId !== deleteTargetId);
  saveProducts(); saveCart(); deleteTargetId = null;
  closeModal("delete-modal"); renderAll(); showToast("Producto eliminado", "error");
}

// ─── Helpers ───
function openModal(id) { document.getElementById(id).classList.add("active"); document.body.style.overflow = "hidden"; }
function closeModal(id) { document.getElementById(id).classList.remove("active"); document.body.style.overflow = ""; }

function showToast(msg, type) {
  const t = document.getElementById("toast"); t.textContent = msg;
  t.className = "toast show " + (type || "");
  setTimeout(() => t.classList.remove("show"), 3000);
}

function toggleSearch() {
  const inp = document.getElementById("search-input");
  inp.classList.toggle("active");
  if (inp.classList.contains("active")) inp.focus();
  else { inp.value = ""; renderProducts(); }
}

// ─── Events ───
function bindEvents() {
  // Search
  document.getElementById("search-toggle").addEventListener("click", toggleSearch);
  document.getElementById("search-input").addEventListener("input", () => renderProducts());
  document.getElementById("search-input").addEventListener("keydown", e => { if (e.key === "Escape") { document.getElementById("search-input").classList.remove("active"); document.getElementById("search-input").value = ""; renderProducts(); } });

  // Sort
  document.getElementById("sort-select").addEventListener("change", () => renderProducts());

  // Admin
  document.getElementById("admin-login-btn").addEventListener("click", () => { isAdmin ? openAddProduct() : openModal("login-modal"); });
  document.getElementById("login-close").addEventListener("click", () => closeModal("login-modal"));
  document.getElementById("login-form").addEventListener("submit", handleLogin);
  document.getElementById("add-product-btn").addEventListener("click", openAddProduct);
  document.getElementById("admin-logout-btn").addEventListener("click", handleLogout);

  // Product form
  document.getElementById("product-modal-close").addEventListener("click", () => closeModal("product-modal"));
  document.getElementById("product-cancel-btn").addEventListener("click", () => closeModal("product-modal"));
  document.getElementById("product-form").addEventListener("submit", handleProductSubmit);
  document.getElementById("product-image").addEventListener("change", handleImageUpload);

  // Drag & drop
  const ua = document.getElementById("file-upload-area");
  ua.addEventListener("dragover", e => { e.preventDefault(); ua.style.borderColor = "var(--primary)"; ua.style.background = "rgba(26,39,68,0.04)"; });
  ua.addEventListener("dragleave", () => { ua.style.borderColor = ""; ua.style.background = ""; });
  ua.addEventListener("drop", e => {
    e.preventDefault(); ua.style.borderColor = ""; ua.style.background = "";
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) { const r = new FileReader(); r.onload = ev => { pendingImageData = ev.target.result; showImagePreview(ev.target.result); }; r.readAsDataURL(file); }
  });

  // Detail modal
  document.getElementById("detail-close").addEventListener("click", () => closeModal("detail-modal"));
  document.getElementById("detail-qty-minus").addEventListener("click", () => { const inp = document.getElementById("detail-qty"); inp.value = Math.max(1, parseInt(inp.value) - 1); });
  document.getElementById("detail-qty-plus").addEventListener("click", () => { const inp = document.getElementById("detail-qty"); inp.value = Math.min(99, parseInt(inp.value) + 1); });
  document.getElementById("detail-add-cart").addEventListener("click", () => {
    if (!currentDetailId) return;
    const qty = parseInt(document.getElementById("detail-qty").value) || 1;
    addToCart(currentDetailId, qty);
    closeModal("detail-modal");
    showToast(`${qty > 1 ? qty + ' productos agregados' : 'Producto agregado'} al carrito 🛒`, "success");
  });

  // Cart modal
  document.getElementById("cart-btn").addEventListener("click", () => { renderCartModal(); openModal("cart-modal"); });
  document.getElementById("cart-modal-close").addEventListener("click", () => closeModal("cart-modal"));
  document.getElementById("cart-clear-btn").addEventListener("click", clearCart);
  document.getElementById("cart-whatsapp-btn").addEventListener("click", sendCartByWhatsApp);

  // Delete modal
  document.getElementById("delete-cancel").addEventListener("click", () => closeModal("delete-modal"));
  document.getElementById("delete-confirm").addEventListener("click", executeDelete);

  // Overlay & escape close
  document.querySelectorAll(".modal-overlay").forEach(o => { o.addEventListener("click", e => { if (e.target === o) { o.classList.remove("active"); document.body.style.overflow = ""; } }); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { document.querySelectorAll(".modal-overlay.active").forEach(m => m.classList.remove("active")); document.body.style.overflow = ""; } });

  // Brand link
  document.getElementById("brand-link").addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Arrivals nav
  const track = document.getElementById("arrivals-track");
  document.getElementById("arrivals-prev")?.addEventListener("click", () => track.scrollBy({ left: -290, behavior: "smooth" }));
  document.getElementById("arrivals-next")?.addEventListener("click", () => track.scrollBy({ left: 290, behavior: "smooth" }));
}

// ─── Scroll ───
function setupScrollEffects() {
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => { nav.classList.toggle("scrolled", window.scrollY > 20); });
  const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } }); }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

// ─── Globals ───
window.showDetail = showDetail;
window.editProduct = editProduct;
window.confirmDelete = confirmDelete;
window.quickAddToCart = quickAddToCart;
window.directWhatsApp = directWhatsApp;
window.updateCartItemQty = updateCartItemQty;
window.removeFromCart = removeFromCart;
