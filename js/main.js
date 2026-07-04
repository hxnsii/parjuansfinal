// ============================
// DATA
// ============================
const menuData = [
  { size: '8"',  pax: '2–3 pax',   price: '₱200',   bestseller: false },
  { size: '9"',  pax: '4–5 pax',   price: '₱300',   bestseller: false },
  { size: '10"', pax: '6–8 pax',   price: '₱400',   bestseller: false },
  { size: '11"', pax: '9–10 pax',  price: '₱500',   bestseller: false },
  { size: '12"', pax: '11–12 pax', price: '₱600',   bestseller: true  },
  { size: '13"', pax: '13–14 pax', price: '₱700',   bestseller: false },
  { size: '14"', pax: '15–18 pax', price: '₱900',   bestseller: false },
  { size: '15"', pax: '19–20 pax', price: '₱1,100', bestseller: false },
  { size: '16"', pax: '21–25 pax', price: '₱1,300', bestseller: false },
  { size: '18"', pax: '26–30 pax', price: '₱1,500', bestseller: true  },
];

const galleryItems = [
  { src: 'images/gallery1.png', caption: 'Freshly made — loaded with shrimp, eggs & chicharon', tag: 'Bilao' },
  { src: 'images/gallery2.png', caption: 'Ready for your celebration! 🎉', tag: 'Party Size' },
  { src: 'images/gallery3.png', caption: 'Authentic Pancit Malabon — order yours today', tag: 'Bilao' },
  { src: 'images/food.png',     caption: 'Classic Pancit Malabon — rich orange sauce goodness', tag: 'Signature' },
  { src: 'images/img2247.png',  caption: 'Made fresh every order — never reheated', tag: 'Fresh Daily' },
  { src: 'images/img2248.png',  caption: 'Perfect for family gatherings & parties', tag: 'Family Size' },
];

const toppingsData = [
  { icon: '🦐', title: 'Fresh Shrimp',    desc: 'Plump, juicy shrimp generously placed on every bilao' },
  { icon: '🥚', title: 'Halved Eggs',     desc: 'Classic hard-boiled eggs, perfectly halved' },
  { icon: '🐟', title: 'Tinapa Flakes',   desc: 'Smoky smoked fish flakes for that authentic flavor' },
  { icon: '🧅', title: 'Chicharon',       desc: 'Crispy pork rinds for satisfying crunch' },
  { icon: '🌿', title: 'Spring Onions',   desc: 'Fresh green onions for color and freshness' },
  { icon: '🍊', title: 'Special Sauce',   desc: 'Our signature rich annatto-based orange sauce' },
];

const branchData = [
  {
    name: 'Parang Branch',
    address: '5 G. Del Pilar St., Parang, Marikina City',
    phones: ['0969-4941-518', '0927-857-2528'],
    map: 'https://www.google.com/maps/@14.6567176,121.114458,3a,75y,211.82h,97.63t/data=!3m7!1e1!3m5!1s_mZm6C71blTtLhhWujXwgQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-7.630287251339922%26panoid%3D_mZm6C71blTtLhhWujXwgQ%26yaw%3D211.82163830924412!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MDYwMy4xIKXMDSoASAFQAw%3D%3D',
  },
  {
    name: 'SSS Vill Branch',
    address: '72 Panorama St. SSS Vill. Concepcion Dos, Marikina City',
    phones: ['0927-1824-202', '0999-3339-527'],
    map: 'https://www.google.com/maps/place/Parjuan\'s+Pancit+Malabon+House/@14.6393705,121.1279048,3a,51.1y,149.27h,89.68t/data=!3m7!1e1!3m5!1sU0TjuzTdwXQlIzCB5ZFsZw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0.3182449498675055%26panoid%3DU0TjuzTdwXQlIzCB5ZFsZw%26yaw%3D149.270972575488!7i16384!8i8192!4m6!3m5!1s0x3397b9f139fc1371:0xb473b985ea1b6025!8m2!3d14.6393145!4d121.1279501!16s%2Fg%2F11pz3vkhvm?entry=ttu&g_ep=EgoyMDI2MDYwMy4xIKXMDSoASAFQAw%3D%3D',
  },
  {
    name: 'Tumana Branch',
    address: 'Bagong Farmers Avenue 1 St., Brgy. Tumana, Marikina City',
    phones: ['0969-4941-518', '0927-857-2528'],
    map: 'https://maps.google.com/?q=Tumana+Marikina+City',
  },
  {
    name: 'San Mateo Branch',
    address: 'Lot 2 Blk 31 Rose St. Modesta Village, Santo Niño, San Mateo',
    phones: ['0969-4941-518'],
    map: 'https://maps.google.com/?q=Modesta+Village+San+Mateo+Rizal',
  },
];

const testimonialData = [
  { text: 'Masarap at sulit! Lagi na kaming nag-oorder dito kapag may birthday sa pamilya. Hindi mapapantayan ang luto!', name: 'Maria Santos', loc: 'Parang, Marikina', emoji: '👩' },
  { text: 'Perfect for family gatherings! Malaki ang bilao at maraming toppings. Lahat ng bisita namin ay nagustuhan!', name: 'Jun Reyes', loc: 'Concepcion, Marikina', emoji: '👨' },
  { text: 'Affordable and delicious — the best combination! Subok na ito ng maraming handaan namin. Always on time ang delivery!', name: 'Ana Dela Cruz', loc: 'Tumana, Marikina', emoji: '👩' },
  { text: 'Favorite Pancit Malabon in Marikina! Ang sarap ng sauce — hindi tuyo, hindi matubig. Perpekto talaga!', name: 'Carlo Bautista', loc: 'San Mateo, Rizal', emoji: '👨' },
  { text: 'Pinaka-sulit na bilao sa buong Marikina! Lagi kaming bumabalik. Highly recommended sa lahat ng may event!', name: 'Rosie Mendoza', loc: 'Marikina City', emoji: '👩' },
];

const marqueeItems = [
  '🍜 Authentic Pancit Malabon',
  '🦐 Fresh Seafood Toppings',
  '🎉 Perfect for Celebrations',
  '🛵 Pickup & Delivery',
  '💰 Starting at ₱200',
  '📍 4 Branches in Marikina & San Mateo',
];

// ============================
// PAGE NAVIGATION
// ============================
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(initReveal, 100);
  }
  // Highlight active nav button
  document.querySelectorAll('.nav-links button, .mobile-menu button').forEach(btn => {
    btn.classList.remove('active-page');
  });
  document.querySelectorAll('.nav-links button, .mobile-menu button').forEach(btn => {
    if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes("'" + name + "'")) {
      btn.classList.add('active-page');
    }
  });
}

// ============================
// RENDER MARQUEE
// ============================
function renderMarquee() {
  const el = document.getElementById('marqueeInner');
  if (!el) return;
  const all = [...marqueeItems, ...marqueeItems];
  el.innerHTML = all.map(item =>
    `<span class="marquee-item">${item}<span class="marquee-dot"></span></span>`
  ).join('');
}

// ============================
// RENDER MENU GRID
// ============================
function renderMenu() {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  grid.innerHTML = menuData.map(item => `
    <div class="menu-card">
      <div class="menu-card-img">
        ${item.bestseller ? '<span class="bestseller-badge">⭐ Best</span>' : ''}
        <img src="images/food.png" alt="Pancit Malabon ${item.size}" loading="lazy" />
      </div>
      <div class="menu-card-body">
        <div class="menu-card-size">Bilao ${item.size}</div>
        <div class="menu-card-pax">👥 ${item.pax}</div>
        <div class="menu-card-price">${item.price} <span>/ bilao</span></div>
        <a href="https://m.me/ParjuansPancitMalabon" target="_blank" class="menu-card-btn pulse-btn">
          🛵 Order Now
        </a>
      </div>
    </div>
  `).join('');
}

// ============================
// RENDER TOPPINGS
// ============================
function renderToppings() {
  const grid = document.getElementById('toppingsGrid');
  if (!grid) return;
  grid.innerHTML = toppingsData.map(t => `
    <div class="topping-card">
      <div class="topping-icon">${t.icon}</div>
      <h3 class="topping-title">${t.title}</h3>
      <p class="topping-desc">${t.desc}</p>
    </div>
  `).join('');
}

// ============================
// RENDER GALLERY (Pinterest masonry)
// ============================
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const cols = [[], [], []];
  galleryItems.forEach((item, i) => cols[i % 3].push(item));

  grid.innerHTML = cols.map(col => `
    <div class="pin-col">
      ${col.map(item => `
        <div class="pin-card" onclick="openLightbox('${item.src}', '${item.caption}')">
          <div class="pin-img-wrap">
            <img src="${item.src}" alt="${item.caption}" loading="lazy" />
            <div class="pin-overlay">
              <div class="pin-view-btn">🔍 View</div>
            </div>
          </div>
          <div class="pin-body">
            <span class="pin-tag">${item.tag}</span>
            <p class="pin-caption">${item.caption}</p>
            <div class="pin-footer">
              <span class="pin-brand">
                <img src="images/logo.png" class="pin-brand-logo" alt="Parjuan's" />
                Parjuan&#39;s
              </span>
              <span class="pin-heart">♥</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `).join('');
}

// ============================
// RENDER BRANCHES
// ============================
function renderBranches() {
  const grid = document.getElementById('branchesGrid');
  if (!grid) return;
  grid.innerHTML = branchData.map(b => `
    <div class="branch-card">
      <div class="branch-icon">📍</div>
      <div class="branch-name">${b.name}</div>
      <div class="branch-address">${b.address}</div>
      <div class="branch-phones">
        ${b.phones.map(p =>
          `<a href="tel:${p.replace(/-/g, '')}" class="branch-phone-link">📞 ${p}</a>`
        ).join('')}
      </div>
      <a href="${b.map}" target="_blank" class="branch-map-btn">🗺️ View on Maps</a>
    </div>
  `).join('');
}

// ============================
// RENDER TESTIMONIALS
// ============================
function setupTestimonials(trackId, dotsId, prevId, nextId) {
  const track = document.getElementById(trackId);
  const dotsContainer = document.getElementById(dotsId);
  if (!track || !dotsContainer) return;

  const bubbleHTML = `
    <span class="t-bubble" style="width:18px;height:18px;left:12%;animation-delay:0s;animation-duration:3.2s"></span>
    <span class="t-bubble" style="width:10px;height:10px;left:30%;animation-delay:0.6s;animation-duration:2.8s"></span>
    <span class="t-bubble" style="width:14px;height:14px;left:52%;animation-delay:1.1s;animation-duration:3.6s"></span>
    <span class="t-bubble" style="width:8px;height:8px;left:70%;animation-delay:0.3s;animation-duration:2.5s"></span>
    <span class="t-bubble" style="width:16px;height:16px;left:85%;animation-delay:1.5s;animation-duration:3s"></span>
    <span class="t-bubble" style="width:11px;height:11px;left:44%;animation-delay:0.9s;animation-duration:4s"></span>
  `;

  track.innerHTML = testimonialData.map((t, i) => `
    <div class="testimonial-card${i === 2 ? ' has-bubbles' : ''}">
      ${i === 2 ? bubbleHTML : ''}
      <div class="testimonial-quote">"</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.emoji}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-loc">📍 ${t.loc}</div>
          <div class="testimonial-stars">★★★★★</div>
        </div>
      </div>
    </div>
  `).join('');

  const cards = track.querySelectorAll('.testimonial-card');
  const visCount = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
  const max = Math.max(0, cards.length - visCount);
  let idx = 0;

  dotsContainer.innerHTML = Array.from({ length: max + 1 }, (_, i) =>
    `<button class="slider-dot ${i === 0 ? 'active' : ''}"></button>`
  ).join('');

  const dotEls = dotsContainer.querySelectorAll('.slider-dot');
  dotEls.forEach((d, i) => d.addEventListener('click', () => go(i)));

  function go(i) {
    idx = Math.max(0, Math.min(i, max));
    const w = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${idx * w}px)`;
    dotEls.forEach((d, j) => d.classList.toggle('active', j === idx));
  }

  document.getElementById(prevId).addEventListener('click', () => go(idx - 1));
  document.getElementById(nextId).addEventListener('click', () => go(idx + 1));
  setInterval(() => go(idx >= max ? 0 : idx + 1), 4200);
}

// ============================
// MENU TABS
// ============================
function switchTab(name, btn) {
  document.querySelectorAll('.menu-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.menu-tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + name).classList.add('active');
}

// ============================
// LIGHTBOX
// ============================
function openLightbox(src, caption) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').textContent = caption;
  document.getElementById('lightbox').classList.add('open');
}

// ============================
// NAVBAR SCROLL
// ============================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ============================
// HAMBURGER MENU
// ============================
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
    }
  });
}

window.closeMobile = function () {
  document.getElementById('mobileMenu').classList.remove('open');
};

// ============================
// SCROLL REVEAL
// ============================
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ============================
// LIGHTBOX CLOSE
// ============================
function initLightbox() {
  document.getElementById('lightboxClose').addEventListener('click', () => {
    document.getElementById('lightbox').classList.remove('open');
  });
  document.getElementById('lightbox').addEventListener('click', function (e) {
    if (e.target === this) this.classList.remove('open');
  });
}

// ============================
// INIT ALL
// ============================
document.addEventListener('DOMContentLoaded', () => {
  renderMarquee();
  renderMenu();
  renderToppings();
  renderGallery();
  renderBranches();
  setupTestimonials('homeTestimonialsTrack', 'homeSliderDots', 'homeSliderPrev', 'homeSliderNext');
  initNavbar();
  initHamburger();
  initLightbox();
  initReveal();
  // Set Home as active on load
  showPage('home');
});
