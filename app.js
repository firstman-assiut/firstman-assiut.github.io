/* =====================================================================
   فرست مان | First Man — Store Configuration & Catalog
   لتعديل رقم الواتساب أو السعر أو إضافة موديلات جديدة عدّل هذا الجزء فقط.
   ===================================================================== */

const STORE_CONFIG = {
  brandAr: 'فرست مان',
  brandEn: 'First Man',
  whatsapp: '201125167794',
  phoneDisplay: '01125167794',
  callPhone: '01106022617',
  callDisplay: '011 06022617',
  branchAddress: 'شارع يسري راغب، برج الأسمنت — أسيوط',
  price: 990,
  oldPrice: 1200,
  sizes: ['M', 'L', 'XL', '2XL'],
  fabricNote: 'خامة ميلتون ثقيلة معالجة ضد الوبر — المعاينة والاسترجاع أثناء تواجد المندوب فقط (مع دفع الشحن عند الاسترجاع، وبعد مغادرة المندوب يُدفع شحن مرة أخرى) — الاستبدال خلال 14 يوم بالفاتورة',
  storageCart: 'fm_assiut_cart_v1',
  storageWish: 'fm_assiut_wish_v1',
  storageOrders: 'fm_assiut_orders_v1',
};

const DELIVERY_METHODS = [
  { id: 'city', label: 'مندوب توصيل — داخل مدينة أسيوط', needsZone: true },
  { id: 'suburbs', label: 'توصيل — أسيوط الجديدة وضواحي المدينة', needsZone: true },
  { id: 'centers', label: 'توصيل — مراكز محافظة أسيوط', needsZone: true },
  { id: 'pickup', label: 'استلام مباشر من الفرع (شارع يسري راغب، برج الأسمنت)', needsZone: false },
];

const ASSIUT_ZONES = {
  city: [
    'حي شرق', 'حي غرب', 'شارع يسري راغب', 'شارع الجمهورية', 'الفريال',
    'الوليدية', 'الأربعين', 'منطقة الجامعة', 'سيتي', 'المعلمين', 'النزلة', 'الهلالي',
  ],
  suburbs: ['أسيوط الجديدة', 'منقباد', 'درنكة', 'بني مر', 'الفتح', 'الواسطى', 'موشا'],
  centers: ['ديروط', 'القوصية', 'منفلوط', 'أبنوب', 'أبو تيج', 'صدفا', 'الغنايم', 'ساحل سليم', 'البداري'],
};

const MODELS = {
  right: {
    name: 'هودي بوكس فت RIGHT بشريط بيج',
    shortName: 'بوكس فت RIGHT',
    price: 1050,
    oldPrice: 1290,
    description: 'هودي بقصّة بوكس فت (Box Fit) عصرية وتطريز RIGHT بارز على الصدر مع شريط بيج كوردروي على الكابيشو والأكمام وكبسولة معدنية عند الرقبة، خامة ميلتون ثقيلة معالجة ضد الوبر.',
    colors: [
      { id: 'right-brown', label: 'بني', hex: '#4F2D21', image: 'assets/right_brown.jpg' },
      { id: 'right-black', label: 'أسود', hex: '#1B1B1E', image: 'assets/right_black.jpg' },
      { id: 'right-grey', label: 'رمادي', hex: '#8E9299', image: 'assets/right_grey.jpg' },
    ],
  },
  'double-zip': {
    name: 'هودي أوفر سايز بسوستة دبل',
    shortName: 'سوستة دبل',
    price: 990,
    oldPrice: 1200,
    description: 'هودي شبابي بقصّة أوفر سايز مريحة وسوستة معدنية دبل (تُفتح من الأعلى والأسفل)، خامة ميلتون ثقيلة معالجة ضد الوبر وجيب أمامي عملي.',
    colors: [
      { id: 'zip-offwhite', label: 'أوف وايت', hex: '#EDEBE3', image: 'assets/zip_offwhite.jpg' },
      { id: 'zip-grey', label: 'رمادي فاتح', hex: '#C6C8CC', image: 'assets/zip_grey.jpg' },
      { id: 'zip-emerald', label: 'أخضر زمردي', hex: '#0F4F42', image: 'assets/zip_emerald.jpg' },
      { id: 'zip-brown', label: 'بني موكا', hex: '#4B3A32', image: 'assets/zip_brown.jpg' },
      { id: 'zip-slate', label: 'رمادي فحمي', hex: '#505E66', image: 'assets/zip_slate.jpg' },
    ],
  },
  pullover: {
    name: 'هودي أوفر سايز سادة',
    shortName: 'أوفر سايز سادة',
    price: 990,
    oldPrice: 1200,
    description: 'هودي شبابي سادة بتصميم عصري بسيط وجيب كانجارو واسع، خامة ميلتون ثقيلة معالجة ضد الوبر ومناسبة للخروج اليومي والجامعة.',
    colors: [
      { id: 'pull-black', label: 'أسود', hex: '#1B1B1E', image: 'assets/pull_black.jpg' },
      { id: 'pull-emerald', label: 'أخضر زمردي', hex: '#0E4E41', image: 'assets/pull_emerald.jpg' },
      { id: 'pull-petrol', label: 'بترولي أزرق', hex: '#134963', image: 'assets/pull_petrol.jpg' },
      { id: 'pull-babyblue', label: 'لبني / بيبي بلو', hex: '#9AC0E5', image: 'assets/pull_babyblue.jpg' },
      { id: 'pull-brown', label: 'بني موكا', hex: '#4E3D34', image: 'assets/pull_brown.jpg' },
    ],
  },
};

// Flatten into 13 catalog cards (one per real uploaded photo)
const PRODUCTS = Object.entries(MODELS).flatMap(([modelKey, model]) =>
  model.colors.map((c) => ({
    id: c.id,
    modelKey,
    title: `${model.name} — ${c.label}`,
    modelName: model.name,
    shortModel: model.shortName,
    colorLabel: c.label,
    colorHex: c.hex,
    image: c.image,
    price: model.price ?? STORE_CONFIG.price,
    oldPrice: model.oldPrice ?? STORE_CONFIG.oldPrice,
    description: model.description,
  }))
);

/* ---------- State ---------- */
const state = {
  filter: 'all',
  search: '',
  drawerView: 'cart', // 'cart' | 'checkout' | 'success'
  lastOrder: null,
  cart: loadJSON(STORE_CONFIG.storageCart, []),
  wish: loadJSON(STORE_CONFIG.storageWish, []),
  orders: loadJSON(STORE_CONFIG.storageOrders, []),
  qv: { modelKey: null, colorId: null, size: 'L', qty: 1 },
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

function formatPrice(n) {
  return `${Number(n).toLocaleString('en-US')} ج.م`;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[m]));
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2500);
}

/* ---------- Catalog Rendering ---------- */
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    if (state.filter === 'wishlist' && !state.wish.includes(p.id)) return false;
    if (state.filter !== 'all' && state.filter !== 'wishlist' && p.modelKey !== state.filter) return false;
    if (q) {
      const hay = `${p.title} ${p.colorLabel} ${p.shortModel} ${p.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const count = document.getElementById('results-count');
  const list = getFilteredProducts();
  count.textContent = `${list.length} موديل / لون متاح`;

  if (!list.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:3rem 1rem;background:var(--surface);border:1px dashed var(--border-strong);border-radius:var(--radius-md);">
        <strong>مفيش نتائج مطابقة حالياً</strong>
        <p style="color:var(--muted);margin:0.4rem 0 1rem;font-size:0.9rem;">جرّب البحث بلون تاني أو اعرض كل الموديلات.</p>
        <button class="btn btn-outline" type="button" onclick="resetFilters()">عرض الكل</button>
      </div>`;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const model = MODELS[p.modelKey];
    const wished = state.wish.includes(p.id);
    const discountPct = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
    return `
      <article class="product-card">
        <div class="product-media" data-open-id="${p.id}">
          <img src="${p.image}" alt="${escapeHTML(p.title)}" loading="lazy" />
          <div class="product-badges">
            <span class="tag sale">خصم ${discountPct}%</span>
          </div>
          <button class="wish-btn ${wished ? 'active' : ''}" type="button" data-wish-id="${p.id}" aria-label="إضافة للمفضلة">
            ${wished ? '♥' : '♡'}
          </button>
        </div>
        <div class="product-body">
          <span class="product-cat">${escapeHTML(p.shortModel)} · ميلتون معالج</span>
          <h3 class="product-title" data-open-id="${p.id}">${escapeHTML(p.title)}</h3>
          <span class="sizes-hint">المقاسات: ${STORE_CONFIG.sizes.join(' · ')}</span>
          <div class="swatch-row" aria-label="ألوان الموديل">
            ${model.colors.map((c) => `
              <button type="button" class="swatch-dot ${c.id === p.id ? 'active' : ''}" style="background:${c.hex}" title="${escapeHTML(c.label)}" data-open-id="${c.id}" aria-label="${escapeHTML(c.label)}"></button>
            `).join('')}
          </div>
          <div class="price-row">
            <span class="price">${formatPrice(p.price)}</span>
            <span class="old-price">${formatPrice(p.oldPrice)}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-dark" data-open-id="${p.id}">اختار المقاس واطلب</button>
            <button type="button" class="btn btn-outline" data-quick-add="${p.id}" title="إضافة سريعة مقاس L">+ L</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

window.resetFilters = function () {
  state.filter = 'all';
  state.search = '';
  document.getElementById('search-input').value = '';
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
  renderProducts();
};

function updateBadges() {
  const totalQty = state.cart.reduce((s, item) => s + item.qty, 0);
  document.getElementById('cart-badge').textContent = totalQty;
  const ob = document.getElementById('orders-badge');
  ob.textContent = state.orders.length;
  ob.hidden = state.orders.length === 0;
}

/* ---------- Cart Logic ---------- */
function addToCart(productId, size, qty = 1) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  const existing = state.cart.find((i) => i.id === productId && i.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: p.id,
      title: p.title,
      shortModel: p.shortModel,
      colorLabel: p.colorLabel,
      image: p.image,
      price: p.price,
      size,
      qty,
    });
  }
  saveJSON(STORE_CONFIG.storageCart, state.cart);
  updateBadges();
  showToast(`تمت الإضافة للسلة: ${p.colorLabel} (${size})`);
}

function changeCartQty(idx, delta) {
  if (!state.cart[idx]) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveJSON(STORE_CONFIG.storageCart, state.cart);
  updateBadges();
  renderDrawer();
}

function removeCartItem(idx) {
  state.cart.splice(idx, 1);
  saveJSON(STORE_CONFIG.storageCart, state.cart);
  updateBadges();
  renderDrawer();
}

function getSubtotal() {
  return state.cart.reduce((s, i) => s + i.price * i.qty, 0);
}

/* ---------- Quick View Modal ---------- */
function openQuickView(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  state.qv = { modelKey: p.modelKey, colorId: p.id, size: 'L', qty: 1 };
  renderQuickView();
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('qv-modal').classList.add('open');
}

function renderQuickView() {
  const model = MODELS[state.qv.modelKey];
  const color = model.colors.find((c) => c.id === state.qv.colorId) || model.colors[0];
  const unitPrice = model.price ?? STORE_CONFIG.price;
  const unitOldPrice = model.oldPrice ?? STORE_CONFIG.oldPrice;
  const waMsg = encodeURIComponent(
    `أهلاً فرست مان، عايز أطلب:\n• الموديل: ${model.name}\n• اللون: ${color.label}\n• المقاس: ${state.qv.size}\n• الكمية: ${state.qv.qty}\n• السعر: ${formatPrice(unitPrice * state.qv.qty)}\n• الدفع عند الاستلام داخل أسيوط`
  );

  document.getElementById('qv-panel').innerHTML = `
    <button type="button" class="close-btn" style="position:absolute;top:0.75rem;left:0.75rem;z-index:4;" onclick="closeAllOverlays()" aria-label="إغلاق">×</button>
    <div class="qv-grid">
      <div class="qv-img">
        <img src="${color.image}" alt="${escapeHTML(model.name + ' - ' + color.label)}" />
      </div>
      <div class="qv-info">
        <div>
          <span class="product-cat">فرست مان · أسيوط</span>
          <h3 style="margin:0.2rem 0 0.45rem;font-size:1.25rem;font-weight:800;">${escapeHTML(model.name)}</h3>
          <div class="price-row" style="padding:0;">
            <span class="price" style="font-size:1.45rem;">${formatPrice(unitPrice)}</span>
            <span class="old-price">${formatPrice(unitOldPrice)}</span>
          </div>
        </div>
        <p style="margin:0;font-size:0.89rem;color:var(--ink-secondary);">${escapeHTML(model.description)}</p>

        <div>
          <div style="font-size:0.84rem;font-weight:700;margin-bottom:0.4rem;">اللون: <span>${escapeHTML(color.label)}</span></div>
          <div class="option-pills">
            ${model.colors.map((c) => `
              <button type="button" class="opt-btn ${c.id === color.id ? 'active' : ''}" onclick="selectQvColor('${c.id}')">
                <span style="width:12px;height:12px;border-radius:50%;background:${c.hex};border:1px solid rgba(128,128,128,0.4);"></span>
                ${escapeHTML(c.label)}
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <div style="font-size:0.84rem;font-weight:700;margin-bottom:0.4rem;">المقاس (M إلى 2XL):</div>
          <div class="option-pills">
            ${STORE_CONFIG.sizes.map((s) => `
              <button type="button" class="opt-btn ${s === state.qv.size ? 'active' : ''}" onclick="selectQvSize('${s}')">${s}</button>
            `).join('')}
          </div>
        </div>

        <div class="specs-box">
          <strong>ضمانات الطلب:</strong> ${STORE_CONFIG.fabricNote}. الدفع عند الاستلام والتوصيل داخل محافظة أسيوط فقط.
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;">
          <div class="qty-control">
            <button type="button" onclick="changeQvQty(-1)">−</button>
            <span>${state.qv.qty}</span>
            <button type="button" onclick="changeQvQty(1)">+</button>
          </div>
          <button type="button" class="btn btn-dark" style="flex:1;" onclick="confirmQvAdd()">أضف للسلة — ${formatPrice(unitPrice * state.qv.qty)}</button>
        </div>
        <a href="https://wa.me/${STORE_CONFIG.whatsapp}?text=${waMsg}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width:100%;">اطلب القطعة مباشرة عبر واتساب</a>
      </div>
    </div>`;
}

window.selectQvColor = (id) => { state.qv.colorId = id; renderQuickView(); };
window.selectQvSize = (s) => { state.qv.size = s; renderQuickView(); };
window.changeQvQty = (d) => { state.qv.qty = Math.max(1, state.qv.qty + d); renderQuickView(); };
window.confirmQvAdd = () => {
  addToCart(state.qv.colorId, state.qv.size, state.qv.qty);
  closeAllOverlays();
  openCart('cart');
};

/* ---------- Drawer (Cart / Checkout / Success) ---------- */
function openCart(view = 'cart') {
  state.drawerView = view;
  renderDrawer();
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
}

function renderDrawer() {
  const title = document.getElementById('drawer-title');
  const body = document.getElementById('drawer-body');
  const footer = document.getElementById('drawer-footer');

  if (state.drawerView === 'cart') {
    title.textContent = `سلة المشتريات (${state.cart.reduce((s, i) => s + i.qty, 0)})`;
    if (!state.cart.length) {
      body.innerHTML = `<div style="text-align:center;padding:3rem 1rem;color:var(--muted);">
        <strong style="display:block;color:var(--ink);margin-bottom:0.4rem;">السلة فارغة حالياً</strong>
        اختار اللون والمقاس اللي يناسبك من موديلات فرست مان.
      </div>`;
      footer.innerHTML = `<button type="button" class="btn btn-outline" style="width:100%;" onclick="closeAllOverlays()">تصفح الموديلات</button>`;
      return;
    }

    body.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${escapeHTML(item.title)}" />
        <div>
          <div style="font-weight:800;font-size:0.9rem;">${escapeHTML(item.shortModel)} — ${escapeHTML(item.colorLabel)}</div>
          <div style="font-size:0.79rem;color:var(--muted);margin:0.15rem 0 0.45rem;">المقاس: ${item.size} · ${formatPrice(item.price)}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div class="qty-control">
              <button type="button" onclick="changeCartQty(${idx},-1)">−</button>
              <span>${item.qty}</span>
              <button type="button" onclick="changeCartQty(${idx},1)">+</button>
            </div>
            <button type="button" style="background:none;border:0;color:var(--danger);font-size:0.8rem;font-weight:700;" onclick="removeCartItem(${idx})">حذف</button>
          </div>
        </div>
      </div>`).join('');

    const sub = getSubtotal();
    footer.innerHTML = `
      <div class="summary-row"><span>إجمالي المنتجات</span><strong>${formatPrice(sub)}</strong></div>
      <div class="summary-row"><span>التوصيل داخل أسيوط</span><span>يُحدد عند التأكيد</span></div>
      <div class="summary-row total"><span>المبلغ المطلوب</span><span>${formatPrice(sub)}</span></div>
      <button type="button" class="btn btn-dark" style="width:100%;margin-top:0.75rem;" onclick="openCart('checkout')">إتمام الطلب داخل أسيوط</button>`;
    return;
  }

  if (state.drawerView === 'checkout') {
    title.textContent = 'بيانات الاستلام داخل أسيوط';
    body.innerHTML = `
      <form id="checkout-form" class="form-grid" novalidate>
        <div class="field">
          <label for="co-name">الاسم بالكامل *</label>
          <input id="co-name" class="input" type="text" placeholder="مثال: أحمد محمد" required />
          <div id="err-name" class="field-error"></div>
        </div>
        <div class="field">
          <label for="co-phone">رقم الموبايل / واتساب *</label>
          <input id="co-phone" class="input" type="tel" dir="ltr" placeholder="01XXXXXXXXX" required />
          <div id="err-phone" class="field-error"></div>
        </div>
        <div class="field">
          <label for="co-method">طريقة التوصيل / الاستلام داخل أسيوط *</label>
          <select id="co-method" class="select" style="width:100%;">
            ${DELIVERY_METHODS.map((m) => `<option value="${m.id}">${escapeHTML(m.label)}</option>`).join('')}
          </select>
        </div>
        <div class="field" id="zone-wrap">
          <label for="co-zone">المنطقة / المركز داخل أسيوط *</label>
          <select id="co-zone" class="select" style="width:100%;"></select>
        </div>
        <div class="field" id="addr-wrap">
          <label for="co-addr">العنوان بالتفصيل وأقرب معلم *</label>
          <textarea id="co-addr" class="textarea" rows="2" placeholder="اسم الشارع، رقم العمارة، الدور، أقرب مكان مشهور..."></textarea>
          <div id="err-addr" class="field-error"></div>
        </div>
        <div class="field">
          <label for="co-notes">ملاحظات إضافية (اختياري)</label>
          <input id="co-notes" class="input" type="text" placeholder="مثال: التواصل قبل الوصول بنص ساعة" />
        </div>
        <div class="specs-box" style="line-height:1.75;">
          <div><strong>طريقة الدفع:</strong> الدفع عند الاستلام.</div>
          <div><strong>المعاينة:</strong> أثناء تواجد المندوب فقط، أما إذا غادر المندوب فسوف يتم دفع شحن مرة أخرى.</div>
          <div><strong>الاسترجاع:</strong> أثناء تواجد المندوب فقط مع دفع قيمة الشحن.</div>
          <div><strong>الاستبدال:</strong> التبديل خلال 14 يوم مرفق بالفاتورة الخاصة بالمحل والطلب.</div>
        </div>
        <label class="checkbox-row">
          <input id="co-confirm" type="checkbox" checked />
          <span>أؤكد أن الطلب داخل محافظة أسيوط فقط</span>
        </label>
        <div id="err-confirm" class="field-error"></div>
      </form>`;

    const methodEl = document.getElementById('co-method');
    const populateZones = () => {
      const m = DELIVERY_METHODS.find((x) => x.id === methodEl.value);
      const zoneWrap = document.getElementById('zone-wrap');
      const addrWrap = document.getElementById('addr-wrap');
      zoneWrap.hidden = !m.needsZone;
      addrWrap.hidden = !m.needsZone;
      if (m.needsZone) {
        document.getElementById('co-zone').innerHTML = ASSIUT_ZONES[m.id]
          .map((z) => `<option value="${escapeHTML(z)}">${escapeHTML(z)}</option>`).join('');
      }
    };
    methodEl.addEventListener('change', populateZones);
    populateZones();

    footer.innerHTML = `
      <div class="summary-row total" style="margin-bottom:0.75rem;border:0;padding:0;">
        <span>الإجمالي (بدون شحن)</span><span>${formatPrice(getSubtotal())}</span>
      </div>
      <div style="display:grid;grid-template-columns:auto 1fr;gap:0.5rem;">
        <button type="button" class="btn btn-outline" onclick="openCart('cart')">رجوع</button>
        <button type="button" class="btn btn-whatsapp" onclick="submitOrder()">تأكيد وإرسال واتساب</button>
      </div>`;
    return;
  }

  if (state.drawerView === 'success' && state.lastOrder) {
    const o = state.lastOrder;
    const waUrl = `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(o.waText)}`;
    title.textContent = 'تم تجهيز الطلب بنجاح';
    body.innerHTML = `
      <div style="background:var(--success-soft);color:var(--success);padding:1rem;border-radius:var(--radius-md);margin-bottom:1rem;">
        <strong style="display:block;font-size:1.05rem;">رقم الطلب: ${o.id}</strong>
        <span style="font-size:0.86rem;">اضغط الزر بالأسفل لإرسال الطلب فوراً إلى واتساب فرست مان لتأكيد الموعد وتكلفة التوصيل.</span>
      </div>
      <div class="specs-box" style="margin-bottom:1rem;line-height:1.8;">
        <div><strong>الاسم:</strong> ${escapeHTML(o.name)}</div>
        <div><strong>الموبايل:</strong> <span dir="ltr">${escapeHTML(o.phone)}</span></div>
        <div><strong>الاستلام:</strong> ${escapeHTML(o.methodLabel)}${o.zone ? ` — ${escapeHTML(o.zone)}` : ''}</div>
        ${o.address ? `<div><strong>العنوان:</strong> ${escapeHTML(o.address)}</div>` : ''}
        <div><strong>الدفع:</strong> الدفع عند الاستلام (المعاينة والاسترجاع أثناء تواجد المندوب فقط مع دفع الشحن — استبدال خلال 14 يوم بالفاتورة)</div>
        <div><strong>الإجمالي:</strong> ${formatPrice(o.subtotal)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.55rem;">
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width:100%;">إرسال الطلب عبر واتساب (${STORE_CONFIG.phoneDisplay})</a>
        <button type="button" class="btn btn-outline" onclick="copyOrderText()">نسخ نص الطلب</button>
      </div>`;
    footer.innerHTML = `<button type="button" class="btn btn-dark" style="width:100%;" onclick="closeAllOverlays()">العودة للمتجر</button>`;
  }
}

window.changeCartQty = changeCartQty;
window.removeCartItem = removeCartItem;
window.openCart = openCart;

window.submitOrder = function () {
  const name = document.getElementById('co-name').value.trim();
  const phone = document.getElementById('co-phone').value.replace(/\s+/g, '');
  const methodId = document.getElementById('co-method').value;
  const method = DELIVERY_METHODS.find((m) => m.id === methodId);
  const zone = method.needsZone ? document.getElementById('co-zone').value : '';
  const address = method.needsZone ? document.getElementById('co-addr').value.trim() : STORE_CONFIG.branchAddress;
  const notes = document.getElementById('co-notes').value.trim();
  const confirmed = document.getElementById('co-confirm').checked;

  let valid = true;
  document.getElementById('err-name').textContent = name.length < 2 ? (valid = false, 'اكتب الاسم بالكامل') : '';
  document.getElementById('err-phone').textContent = !/^01[0125]\d{8}$/.test(phone) ? (valid = false, 'اكتب رقم موبايل مصري صحيح (11 رقم)') : '';
  document.getElementById('err-addr').textContent = (method.needsZone && address.length < 5) ? (valid = false, 'اكتب العنوان بالتفصيل داخل أسيوط') : '';
  document.getElementById('err-confirm').textContent = !confirmed ? (valid = false, 'يجب تأكيد أن الطلب داخل أسيوط') : '';
  if (!valid) return;

  const orderId = 'FM-' + Math.floor(1000 + Math.random() * 9000);
  const subtotal = getSubtotal();
  const lines = state.cart.map((i, idx) =>
    `${idx + 1}) ${i.shortModel} — ${i.colorLabel} | مقاس ${i.size} | عدد ${i.qty} = ${formatPrice(i.price * i.qty)}`
  ).join('\n');

  const waText =
    `طلب جديد من متجر فرست مان (أسيوط)\n` +
    `رقم الطلب: ${orderId}\n\n` +
    `المنتجات:\n${lines}\n\n` +
    `إجمالي المنتجات: ${formatPrice(subtotal)}\n` +
    `طريقة الاستلام: ${method.label}${zone ? ` (${zone})` : ''}\n` +
    `العنوان: ${address}\n` +
    `الاسم: ${name}\n` +
    `الموبايل: ${phone}\n` +
    `الدفع: عند الاستلام\n` +
    `السياسة: المعاينة والاسترجاع أثناء تواجد المندوب فقط (مع دفع الشحن عند الاسترجاع، وبعد المغادرة يُدفع شحن مرة أخرى) — الاستبدال خلال 14 يوم بالفاتورة` +
    (notes ? `\nملاحظات: ${notes}` : '');

  const order = {
    id: orderId,
    date: new Date().toLocaleDateString('ar-EG'),
    name,
    phone,
    methodLabel: method.label,
    zone,
    address,
    subtotal,
    items: [...state.cart],
    waText,
  };

  state.orders.unshift(order);
  state.lastOrder = order;
  state.cart = [];
  saveJSON(STORE_CONFIG.storageOrders, state.orders);
  saveJSON(STORE_CONFIG.storageCart, state.cart);
  updateBadges();
  openCart('success');
};

window.copyOrderText = function () {
  if (!state.lastOrder) return;
  navigator.clipboard?.writeText(state.lastOrder.waText).then(() => showToast('تم نسخ تفاصيل الطلب'));
};

/* ---------- Orders Modal ---------- */
function openOrders() {
  const body = document.getElementById('orders-body');
  if (!state.orders.length) {
    body.innerHTML = `<div style="text-align:center;padding:2.5rem 1rem;color:var(--muted);">مفيش طلبات مسجلة لسه على الجهاز ده.</div>`;
  } else {
    body.innerHTML = state.orders.map((o) => `
      <div style="background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:0.95rem;margin-bottom:0.8rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
          <strong>${escapeHTML(o.id)}</strong>
          <span style="font-size:0.78rem;color:var(--success);background:var(--success-soft);padding:0.16rem 0.55rem;border-radius:999px;font-weight:700;">جاهز للتأكيد داخل أسيوط</span>
        </div>
        <div style="font-size:0.84rem;color:var(--ink-secondary);line-height:1.7;">
          <div>${escapeHTML(o.methodLabel)}${o.zone ? ` — ${escapeHTML(o.zone)}` : ''}</div>
          <div>الإجمالي: <strong>${formatPrice(o.subtotal)}</strong> · ${o.items.length} قطعة</div>
        </div>
        <a href="https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(o.waText)}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width:100%;min-height:38px;font-size:0.82rem;margin-top:0.65rem;">إعادة الإرسال على واتساب</a>
      </div>`).join('');
  }
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('orders-modal').classList.add('open');
}

function closeAllOverlays() {
  document.getElementById('backdrop').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('qv-modal').classList.remove('open');
  document.getElementById('orders-modal').classList.remove('open');
}
window.closeAllOverlays = closeAllOverlays;

/* ---------- Event Wiring ---------- */
document.addEventListener('click', (e) => {
  const wishBtn = e.target.closest('[data-wish-id]');
  if (wishBtn) {
    e.stopPropagation();
    const id = wishBtn.dataset.wishId;
    if (state.wish.includes(id)) {
      state.wish = state.wish.filter((x) => x !== id);
      showToast('تمت الإزالة من المفضلة');
    } else {
      state.wish.push(id);
      showToast('تمت الإضافة للمفضلة');
    }
    saveJSON(STORE_CONFIG.storageWish, state.wish);
    renderProducts();
    return;
  }

  const quickAdd = e.target.closest('[data-quick-add]');
  if (quickAdd) {
    e.stopPropagation();
    addToCart(quickAdd.dataset.quickAdd, 'L', 1);
    return;
  }

  const openEl = e.target.closest('[data-open-id]');
  if (openEl) {
    openQuickView(openEl.dataset.openId);
    return;
  }

  const tabBtn = e.target.closest('.tab-btn');
  if (tabBtn) {
    state.filter = tabBtn.dataset.filter;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === tabBtn));
    renderProducts();
  }
});

document.getElementById('search-input').addEventListener('input', (e) => {
  state.search = e.target.value;
  renderProducts();
});
document.getElementById('cart-btn').addEventListener('click', () => openCart('cart'));
document.getElementById('close-cart').addEventListener('click', closeAllOverlays);
document.getElementById('orders-btn').addEventListener('click', openOrders);
document.getElementById('close-orders').addEventListener('click', closeAllOverlays);
document.getElementById('backdrop').addEventListener('click', closeAllOverlays);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllOverlays(); });

renderProducts();
updateBadges();
