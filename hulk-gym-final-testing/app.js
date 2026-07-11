// ===== TRANSFORMATION SLIDESHOW =====
let currentSlide = 0;
const totalSlides = 12;

function goToSlide(index) {
  const slides = document.querySelectorAll('.transform-slide');
  const dots = document.querySelectorAll('.t-dot');
  slides[currentSlide].classList.remove('active', 'zoom-in');
  dots[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active', 'zoom-in');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide((currentSlide + 1) % totalSlides);
}

// ===== CAPTAIN SLIDESHOW =====
let currentCaptainSlide = 0;
const totalCaptainSlides = 4;

function goToCaptainSlide(index) {
  const slides = document.querySelectorAll('.captain-slide');
  const dots = document.querySelectorAll('.c-dot');
  slides[currentCaptainSlide].classList.remove('active', 'zoom-in');
  dots[currentCaptainSlide].classList.remove('active');
  currentCaptainSlide = index;
  slides[currentCaptainSlide].classList.add('active', 'zoom-in');
  dots[currentCaptainSlide].classList.add('active');
}

function nextCaptainSlide() {
  goToCaptainSlide((currentCaptainSlide + 1) % totalCaptainSlides);
}

document.addEventListener('DOMContentLoaded', function () {
  setInterval(nextSlide, 3500);
  setInterval(nextCaptainSlide, 3800);
});

// ===== CALCULATOR TABS =====
function switchCalc(name, btn) {
  document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('calc-' + name).classList.add('active');
}

// ===== CALORIES CALCULATOR =====
function calcCalories() {
  const h = parseFloat(document.getElementById('cal-height').value);
  const w = parseFloat(document.getElementById('cal-weight').value);
  const age = parseFloat(document.getElementById('cal-age').value);
  const gender = document.getElementById('cal-gender').value;
  const activity = parseFloat(document.getElementById('cal-activity').value);
  if (!h || !w || !age) { alert('أدخل جميع البيانات'); return; }
  let bmr = gender === 'male' ? 10 * w + 6.25 * h - 5 * age + 5 : 10 * w + 6.25 * h - 5 * age - 161;
  const tdee = Math.round(bmr * activity);
  document.getElementById('cal-tdee').textContent = tdee;
  document.getElementById('cal-cut').textContent = tdee - 500;
  document.getElementById('cal-maintain').textContent = tdee;
  document.getElementById('cal-bulk').textContent = tdee + 300;
  document.getElementById('cal-result').style.display = 'block';
}

// ===== METABOLISM CALCULATOR =====
function calcMetabolism() {
  const h = parseFloat(document.getElementById('met-height').value);
  const w = parseFloat(document.getElementById('met-weight').value);
  const age = parseFloat(document.getElementById('met-age').value);
  const gender = document.getElementById('met-gender').value;
  if (!h || !w || !age) { alert('أدخل جميع البيانات'); return; }
  let bmr = gender === 'male' ? 10 * w + 6.25 * h - 5 * age + 5 : 10 * w + 6.25 * h - 5 * age - 161;
  bmr = Math.round(bmr);
  document.getElementById('met-bmr').textContent = bmr;
  document.getElementById('met-protein').textContent = Math.round(w * 2.2);
  document.getElementById('met-carb').textContent = Math.round((bmr * 0.45) / 4);
  document.getElementById('met-fat').textContent = Math.round((bmr * 0.25) / 9);
  document.getElementById('met-result').style.display = 'block';
}

// ===== BODY FAT CALCULATOR =====
function toggleFatFields() {
  const gender = document.getElementById('fat-gender').value;
  document.getElementById('fat-hip-group').style.display = gender === 'female' ? 'block' : 'none';
}

function calcFat() {
  const h = parseFloat(document.getElementById('fat-height').value);
  const waist = parseFloat(document.getElementById('fat-waist').value);
  const neck = parseFloat(document.getElementById('fat-neck').value);
  const gender = document.getElementById('fat-gender').value;
  if (!h || !waist || !neck) { alert('أدخل جميع البيانات'); return; }
  let fatPct;
  if (gender === 'male') {
    fatPct = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(h)) - 450;
  } else {
    const hip = parseFloat(document.getElementById('fat-hip').value) || 95;
    fatPct = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(h)) - 450;
  }
  fatPct = Math.max(3, Math.min(60, fatPct)).toFixed(1);
  const estW = Math.round(h * 0.4);
  const fatMass = (estW * fatPct / 100).toFixed(1);
  const leanMass = (estW - fatMass).toFixed(1);
  let category = gender === 'male'
    ? (fatPct < 6 ? 'رياضي محترف' : fatPct < 14 ? 'لياقة ممتازة' : fatPct < 18 ? 'متوسط' : fatPct < 25 ? 'زيادة' : 'سمنة')
    : (fatPct < 14 ? 'رياضية محترفة' : fatPct < 21 ? 'لياقة ممتازة' : fatPct < 25 ? 'متوسط' : fatPct < 32 ? 'زيادة' : 'سمنة');
  document.getElementById('fat-percent').textContent = fatPct;
  document.getElementById('fat-lean').textContent = leanMass;
  document.getElementById('fat-mass').textContent = fatMass;
  document.getElementById('fat-category').textContent = category;
  document.getElementById('fat-result').style.display = 'block';
}

// ===== BOOKING =====
function submitBooking(e) {
  e.preventDefault();
  const type = document.getElementById('bookType').value;
  const name = document.getElementById('bookName').value;
  const notes = document.getElementById('bookNotes').value;
  const typeMap = { personal: 'تدريب شخصي', group: 'تدريب جماعي', online: 'تدريب أونلاين', nutrition: 'استشارة تغذية' };
  const text = [
    '📋 *طلب حجز جديد – HULK GYM*',
    `👤 الاسم: ${name}`,
    `📋 النوع: ${typeMap[type] || type}`,
    notes ? `📝 ملاحظات: ${notes}` : ''
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/201149694169?text=${encodeURIComponent(text)}`, '_blank');
  e.target.reset();
}

// ===== MOBILE NAV =====
function toggleMenu() {
  const nav = document.querySelector('.main-nav');
  if (!nav) return;
  const isOpen = nav.style.display === 'flex';
  if (isOpen) { nav.style.display = ''; nav.style.position = ''; return; }
  Object.assign(nav.style, { display: 'flex', flexDirection: 'column', position: 'absolute', top: '80px', right: '0', left: '0', background: 'rgba(5,10,5,0.98)', padding: '20px', gap: '16px', zIndex: '100', borderBottom: '1px solid rgba(57,255,20,0.2)' });
}

// ===== TSHIRT FILTER =====
function filterTshirts(color, btn) {
  document.querySelectorAll('.tshirt-ctrl-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tshirt-card').forEach(card => {
    card.style.display = (color === 'all' || card.dataset.color === color) ? 'block' : 'none';
  });
}

// ===================================================
// ===== UNIFIED CART SYSTEM =====
// ===================================================

const cart = {
  items: [],
  isOpen: false,
  storageKey: 'hulkGymCartItems',

  makeItemId(productId, size) {
    const safeProductId = String(productId || '').trim();
    const safeSize = String(size || 'default').trim() || 'default';
    return `${safeProductId}__${safeSize}`;
  },

  normalizeItem(item) {
    const size = item.size || '';
    const productId = item.productId || item.name || '';
    const id = item.id || this.makeItemId(productId, size);
    return {
      ...item,
      productId,
      size,
      id,
      qty: Number.isFinite(item.qty) && item.qty > 0 ? item.qty : 1,
    };
  },

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch (error) {
      console.warn('Unable to save cart state:', error);
    }
  },

  load() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (!stored) return;
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        this.items = parsed.map(item => this.normalizeItem(item));
      }
    } catch (error) {
      console.warn('Unable to restore cart state:', error);
      this.items = [];
    }
  },

  add(item) {
    const normalizedItem = this.normalizeItem(item);
    const existing = this.items.find(i => i.id === normalizedItem.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push(normalizedItem);
    }
    this.render();
    this.showToast(normalizedItem.name);
    // Auto-open drawer on first add
    if (this.items.length === 1 || !this.isOpen) {
      this.open();
    }
  },

  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.render();
    if (this.items.length === 0) this.updateBubble();
  },

  changeQty(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) this.remove(id);
    else this.render();
  },

  setSize(id, size) {
    const index = this.items.findIndex(i => i.id === id);
    if (index === -1) return;

    const item = this.items[index];
    if (item.size === size) return;

    const nextId = this.makeItemId(item.productId, size);
    const duplicateIndex = this.items.findIndex((entry, entryIndex) => entryIndex !== index && entry.id === nextId);
    if (duplicateIndex !== -1) {
      this.items[duplicateIndex].qty += item.qty;
      this.items.splice(index, 1);
    } else {
      item.id = nextId;
      item.size = size;
    }

    this.render();
  },

  get count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  get total() {
    return this.items.reduce((sum, i) => {
      const price = parseInt(i.price.replace(/[^\d]/g, '')) || 0;
      return sum + price * i.qty;
    }, 0);
  },

  open() {
    this.isOpen = true;
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartOverlay').classList.add('show');
  },

  close() {
    this.isOpen = false;
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('show');
  },

  toggle() {
    this.isOpen ? this.close() : this.open();
  },

  updateBubble() {
    const bubble = document.getElementById('cartBubble');
    const count = this.count;
    if (count > 0) {
      bubble.textContent = count;
      bubble.style.display = 'flex';
    } else {
      bubble.style.display = 'none';
    }
  },

  showToast(name) {
    const toast = document.getElementById('cartToast');
    toast.querySelector('.toast-name').textContent = name;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  },

  render() {
    this.updateBubble();
    const list = document.getElementById('cartItemsList');
    const emptyState = document.getElementById('cartEmpty');
    const footer = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');

    if (this.items.length === 0) {
      list.innerHTML = '';
      emptyState.style.display = 'flex';
      footer.style.display = 'none';
      this.save();
      return;
    }

    emptyState.style.display = 'none';
    footer.style.display = 'block';
    totalEl.textContent = this.total.toLocaleString() + ' ج';

    list.innerHTML = this.items.map(item => `
      <div class="cart-item" data-id="${String(item.id).replace(/"/g, '&quot;')}">
        <div class="cart-item-img">
          ${item.img
            ? `<img src="${item.img}" alt="${item.name}" />`
            : `<div class="cart-item-img-placeholder">${item.type === 'tshirt' ? '👕' : '💊'}</div>`
          }
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          ${item.type === 'tshirt' && Array.isArray(item.availableSizes) && item.availableSizes.length ? `
            <div class="cart-item-size-picker">
              <span class="cart-item-size-label">المقاس</span>
              <div class="cart-size-options">
                ${item.availableSizes.map(size => `
                  <button class="cart-size-btn ${item.size === size ? 'active' : ''}" onclick="cart.setSize(${JSON.stringify(item.id)}, ${JSON.stringify(size)})">${size}</button>
                `).join('')}
              </div>
            </div>
          ` : `${item.size ? `<div class="cart-item-size">مقاس: <strong>${item.size}</strong></div>` : ''}`}
          <div class="cart-item-price">${item.price}</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="cart.changeQty(${JSON.stringify(item.id)}, -1)" aria-label="تقليل">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="cart.changeQty(${JSON.stringify(item.id)}, 1)" aria-label="زيادة">+</button>
          <button class="remove-btn" onclick="cart.remove(${JSON.stringify(item.id)})" aria-label="حذف">×</button>
        </div>
      </div>
    `).join('');

    this.save();
  },

  checkout() {
    if (!this.items.length) return;
    const lines = this.items.map(item => {
      const typeText = item.type === 'tshirt' ? '👕 تيشيرت' : '💊 منتج';
      const sizeText = item.size ? ` - مقاس ${item.size}` : '';
      const unitPrice = parseInt(item.price.replace(/[^\d]/g, '')) || 0;
      return `${typeText}: ${item.name}${sizeText} - العدد ${item.qty} = ${(unitPrice * item.qty).toLocaleString()} ج`;
    });

    const msg = [
      '🛒 *طلب جديد – HULK GYM*',
      '',
      ...lines,
      '',
      `💰 *الإجمالي: ${this.total.toLocaleString()} ج*`,
      '',
      'أرجو التواصل لتأكيد الطلب والشحن 🙏'
    ].join('\n');
    window.open(`https://wa.me/201149694169?text=${encodeURIComponent(msg)}`, '_blank');
  }
};

// ===== PRODUCT ADD TO CART =====
function addToCartProduct(btn) {
  const product = btn.closest('.supp-product');
  const name = product.querySelector('.supp-prod-info p')?.textContent.trim();
  const price = product.querySelector('.supp-price')?.textContent.trim();
  const img = product.querySelector('img')?.src || '';
  const productId = name;

  cart.add({ productId, name, price, img, type: 'product', size: '' });

  btn.textContent = '✅ تمت الإضافة';
  btn.disabled = true;
  setTimeout(() => { btn.textContent = 'أضف للسلة'; btn.disabled = false; }, 1600);
}

function addToCartTshirt(btn) {
  const card = btn.closest('.tshirt-card');
  const name = card.querySelector('h4').textContent;
  const selectedSizes = Array.from(card.querySelectorAll('.size-btn.active')).map(sizeBtn => sizeBtn.textContent.trim());
  const availableSizes = (card.dataset.size || '')
    .split(',')
    .map(size => size.trim())
    .filter(Boolean);
  const price = card.querySelector('.tshirt-price').textContent;
  const img = card.querySelector('.tshirt-img-wrap img')?.src || '';
  const productId = name;

  if (price === '***') {
    btn.textContent = '⏳ قريباً';
    setTimeout(() => { btn.textContent = 'أضف للسلة 🛒'; }, 1400);
    return;
  }

  const sizesToAdd = selectedSizes.length ? selectedSizes : [availableSizes[0] || 'M'];
  sizesToAdd.forEach(size => {
    cart.add({ productId, name, price, img, type: 'tshirt', size, availableSizes });
  });

  btn.textContent = '✅ تمت الإضافة';
  btn.disabled = true;
  setTimeout(() => { btn.textContent = 'أضف للسلة 🛒'; btn.disabled = false; }, 1600);
}

// Keep legacy checkout functions as no-ops to avoid any stale references
function checkoutTshirts() { cart.checkout(); }
function checkoutProducts() { cart.checkout(); }

// ===== INJECT CART UI INTO PAGE =====
function injectCartUI() {
  // Floating cart button
  const fab = document.createElement('button');
  fab.id = 'cartFab';
  fab.setAttribute('aria-label', 'عرض السلة');
  fab.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="24" height="24">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
    <span id="cartBubble" style="display:none">0</span>
  `;
  fab.onclick = () => cart.toggle();
  document.body.appendChild(fab);

  // Overlay
  const overlay = document.createElement('div');
  overlay.id = 'cartOverlay';
  overlay.onclick = () => cart.close();
  document.body.appendChild(overlay);

  // Drawer
  const drawer = document.createElement('div');
  drawer.id = 'cartDrawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-label', 'سلة الطلبات');
  drawer.innerHTML = `
    <div class="cart-header">
      <div class="cart-header-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        سلة الطلبات
      </div>
      <button class="cart-close-btn" onclick="cart.close()" aria-label="إغلاق السلة">←</button>
    </div>

    <div id="cartEmpty" class="cart-empty" style="display:flex">
      <div class="cart-empty-icon">🛒</div>
      <p>السلة فارغة</p>
      <small>أضف منتجات أو تيشيرتات لتظهر هنا</small>
    </div>

    <div id="cartItemsList" class="cart-items-list"></div>

    <div id="cartFooter" class="cart-footer" style="display:none">
      <div class="cart-total-row">
        <span>الإجمالي</span>
        <span id="cartTotal" class="cart-total-val">0 ج</span>
      </div>
      <button class="cart-checkout-btn" onclick="cart.checkout()">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <strong>تأكيد الطلب عبر واتساب</strong>
      </button>
      <button class="cart-continue-btn" onclick="cart.close()">
        متابعة التسوق
      </button>
      <button class="cart-clear-btn" onclick="if(confirm('مسح كل العناصر؟')){ cart.items=[]; cart.render(); }">
        مسح السلة
      </button>
    </div>
  `;
  document.body.appendChild(drawer);

  // Toast notification
  const toast = document.createElement('div');
  toast.id = 'cartToast';
  toast.innerHTML = `<span>✅ تمت الإضافة:</span> <span class="toast-name"></span>`;
  document.body.appendChild(toast);

  // Inject cart styles
  const style = document.createElement('style');
  style.textContent = `
    /* FAB */
    #cartFab {
      position: fixed;
      bottom: 28px;
      left: 28px;
      z-index: 9000;
      width: 58px;
      height: 58px;
      border-radius: 50%;
      background: #39ff14;
      color: #050a05;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 20px rgba(57,255,20,0.35);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    #cartFab:hover { transform: scale(1.08); box-shadow: 0 6px 28px rgba(57,255,20,0.5); }
    #cartBubble {
      position: absolute;
      top: 6px;
      right: 6px;
      background: #ff3333;
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid #050a05;
    }

    /* OVERLAY */
    #cartOverlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      z-index: 9100;
      backdrop-filter: blur(2px);
      opacity: 0;
      transition: opacity 0.25s;
    }
    #cartOverlay.show { display: block; opacity: 1; }

    /* DRAWER */
    #cartDrawer {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: min(420px, 100vw);
      background: #0d120d;
      border-right: 1px solid rgba(57,255,20,0.15);
      z-index: 9200;
      display: flex;
      flex-direction: column;
      transform: translateX(-100%);
      transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
      overflow: visible;
    }
    #cartDrawer.open { transform: translateX(0); }

    /* DRAWER HEADER */
    .cart-header {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 20px 16px;
      border-bottom: 1px solid rgba(57,255,20,0.12);
      flex-shrink: 0;
    }
    .cart-header-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: 'Cairo', sans-serif;
      font-weight: 700;
      font-size: 1.05rem;
      color: #fff;
    }
    .cart-header-title svg { color: #39ff14; }
    .cart-close-btn {
      position: absolute;
      right: 0;
      top: calc(50% + 4px);
      background: rgba(255,255,255,0.06);
      border: none;
      color: #aaa;
      width: 36px;
      height: 36px;
      border-radius: 999px;
      cursor: pointer;
      font-size: 1.35rem;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      transform: translate(50%, -50%);
      z-index: 1;
      transition: background 0.15s, color 0.15s, transform 0.15s;
    }
    .cart-close-btn:hover { background: rgba(255,60,60,0.15); color: #ff5555; transform: translate(50%, -50%) scale(1.03); }

    /* EMPTY STATE */
    .cart-empty {
      flex: 1;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 40px 20px;
      text-align: center;
    }
    .cart-empty-icon { font-size: 3rem; opacity: 0.3; }
    .cart-empty p { color: #aaa; font-family: 'Cairo', sans-serif; font-size: 1rem; margin: 0; }
    .cart-empty small { color: #666; font-family: 'Cairo', sans-serif; font-size: 0.8rem; }

    /* ITEMS LIST */
    #cartItemsList {
      flex: 1;
      overflow-y: auto;
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    #cartItemsList::-webkit-scrollbar { width: 4px; }
    #cartItemsList::-webkit-scrollbar-track { background: transparent; }
    #cartItemsList::-webkit-scrollbar-thumb { background: rgba(57,255,20,0.2); border-radius: 2px; }

    /* CART ITEM */
    .cart-item {
      display: flex;
      align-items: center;
      gap: 12px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 10px;
      padding: 10px 12px;
      transition: border-color 0.2s;
    }
    .cart-item:hover { border-color: rgba(57,255,20,0.2); }
    .cart-item-img {
      width: 52px;
      height: 52px;
      border-radius: 8px;
      overflow: hidden;
      flex-shrink: 0;
      background: rgba(255,255,255,0.06);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .cart-item-img img { width: 100%; height: 100%; object-fit: cover; }
    .cart-item-img-placeholder { font-size: 1.6rem; }
    .cart-item-details { flex: 1; min-width: 0; }
    .cart-item-name {
      font-family: 'Cairo', sans-serif;
      font-size: 0.85rem;
      font-weight: 600;
      color: #f0f0f0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cart-item-size {
      font-family: 'Cairo', sans-serif;
      font-size: 0.72rem;
      color: #888;
      margin-top: 2px;
    }
    .cart-item-size strong { color: #39ff14; }
    .cart-item-size-picker {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 5px;
    }
    .cart-item-size-label {
      font-family: 'Cairo', sans-serif;
      font-size: 0.72rem;
      color: #8f8f8f;
    }
    .cart-size-options {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .cart-size-btn {
      min-width: 34px;
      height: 28px;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid rgba(57,255,20,0.2);
      background: rgba(57,255,20,0.06);
      color: #d8d8d8;
      font-family: 'Cairo', sans-serif;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s, color 0.15s, transform 0.15s;
    }
    .cart-size-btn:hover {
      background: rgba(57,255,20,0.14);
      border-color: rgba(57,255,20,0.35);
      transform: translateY(-1px);
    }
    .cart-size-btn.active {
      background: #39ff14;
      border-color: #39ff14;
      color: #050a05;
    }
    .cart-item-price {
      font-family: 'Bebas Neue', 'Cairo', sans-serif;
      font-size: 0.95rem;
      color: #39ff14;
      letter-spacing: 0.5px;
      margin-top: 3px;
    }
    .cart-item-controls {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .qty-btn {
      width: 26px;
      height: 26px;
      border-radius: 6px;
      border: 1px solid rgba(57,255,20,0.25);
      background: rgba(57,255,20,0.06);
      color: #39ff14;
      font-size: 1rem;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s;
    }
    .qty-btn:hover { background: rgba(57,255,20,0.18); }
    .qty-val {
      font-family: 'Cairo', sans-serif;
      font-size: 0.9rem;
      font-weight: 700;
      color: #fff;
      min-width: 20px;
      text-align: center;
    }
    .remove-btn {
      width: 26px;
      height: 26px;
      border-radius: 6px;
      border: 1px solid rgba(255,80,80,0.2);
      background: rgba(255,80,80,0.06);
      color: #ff6666;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 2px;
      transition: background 0.15s;
    }
    .remove-btn:hover { background: rgba(255,80,80,0.2); }

    /* FOOTER */
    .cart-footer {
      padding: 16px 20px 24px;
      border-top: 1px solid rgba(57,255,20,0.12);
      flex-shrink: 0;
    }
    .cart-total-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
      font-family: 'Cairo', sans-serif;
      color: #ccc;
      font-size: 0.9rem;
    }
    .cart-total-val {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.5rem;
      color: #39ff14;
      letter-spacing: 1px;
    }
    .cart-checkout-btn {
      width: 100%;
      background: #39ff14;
      color: #050a05;
      border: none;
      border-radius: 10px;
      padding: 14px 20px;
      font-family: 'Cairo', sans-serif;
      font-weight: 700;
      font-size: 0.95rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: background 0.2s, transform 0.15s;
      margin-bottom: 10px;
    }
    .cart-checkout-btn strong { font-weight: 900; }
    .cart-checkout-btn:hover { background: #55ff2a; transform: translateY(-1px); }
    .cart-checkout-btn:active { transform: scale(0.98); }
    .cart-continue-btn {
      width: 100%;
      background: transparent;
      border: 1px solid rgba(57,255,20,0.35);
      border-radius: 10px;
      color: #39ff14;
      font-family: 'Cairo', sans-serif;
      font-size: 0.9rem;
      font-weight: 700;
      padding: 12px 20px;
      cursor: pointer;
      transition: background 0.15s, transform 0.15s;
      margin-bottom: 10px;
    }
    .cart-continue-btn:hover { background: rgba(57,255,20,0.08); transform: translateY(-1px); }
    .cart-continue-btn:active { transform: scale(0.98); }
    .cart-clear-btn {
      width: 100%;
      background: transparent;
      border: 1px solid rgba(255,80,80,0.2);
      border-radius: 8px;
      color: #ff6666;
      font-family: 'Cairo', sans-serif;
      font-size: 0.8rem;
      padding: 8px;
      cursor: pointer;
      transition: background 0.15s;
    }
    .cart-clear-btn:hover { background: rgba(255,80,80,0.08); }

    /* TOAST */
    #cartToast {
      position: fixed;
      bottom: 100px;
      left: 28px;
      background: #1a2a1a;
      border: 1px solid rgba(57,255,20,0.3);
      border-radius: 10px;
      padding: 12px 18px;
      color: #ccc;
      font-family: 'Cairo', sans-serif;
      font-size: 0.85rem;
      z-index: 9500;
      transform: translateY(20px);
      opacity: 0;
      pointer-events: none;
      transition: transform 0.25s, opacity 0.25s;
      max-width: 260px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.4);
    }
    #cartToast.show { transform: translateY(0); opacity: 1; }
    .toast-name { color: #39ff14; font-weight: 600; }

    @media (max-width: 480px) {
      #cartFab { bottom: 20px; left: 20px; width: 52px; height: 52px; }
      #cartToast { left: 16px; bottom: 88px; }
    }
  `;
  document.head.appendChild(style);
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  document.querySelectorAll('.supp-cat-card, .trainer-card, .tshirt-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 }).observe(el);
  });
}

// ===== INIT ADD-TO-CART BUTTONS FOR SUPPLEMENTS =====
function initSuppButtons() {
  document.querySelectorAll('.supp-product').forEach(product => {
    const info = product.querySelector('.supp-prod-info');
    if (!info || info.querySelector('.supp-add-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'supp-add-btn';
    btn.textContent = 'أضف للسلة';
    btn.addEventListener('click', function () { addToCartProduct(this); });
    info.appendChild(btn);
  });
}

// ===== SIZE BUTTON SELECTION =====
function initSizeBtns() {
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      this.classList.toggle('active');

      const sizeGroup = this.closest('.tshirt-sizes');
      const activeCount = sizeGroup.querySelectorAll('.size-btn.active').length;
      if (activeCount === 0) {
        this.classList.add('active');
      }
    });
  });
}

// ===== BOOT =====
document.addEventListener('DOMContentLoaded', function () {
  injectCartUI();
  cart.load();
  cart.render();
  initSuppButtons();
  initSizeBtns();
  initScrollAnimations();
  // Hide old cart bars if they still exist in HTML
  ['tshirtCartBar', 'productCartBar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
});
