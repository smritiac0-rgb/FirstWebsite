const MENU_ITEMS = [
  {
    id: "cultured-croissant",
    name: "Cultured Butter Croissant",
    category: "viennoiserie",
    price: 4.75,
    tag: "72h Laminated",
    tagTone: "",
    description: "Crisp golden shards yielding to an airy, honeycombed center folded with 84% European cultured butter.",
    icon: "croissant"
  },
  {
    id: "cardamom-knot",
    name: "Brown-Butter Cardamom Knot",
    category: "viennoiserie",
    price: 5.25,
    tag: "House Favorite",
    tagTone: "",
    description: "Hand-twisted brioche glazed in Madagascar vanilla syrup with freshly cracked green cardamom & pearl sugar.",
    icon: "knot"
  },
  {
    id: "pain-au-chocolat",
    name: "Pain au Chocolat",
    category: "viennoiserie",
    price: 5.5,
    tag: "70% Dark Cocoa",
    tagTone: "",
    description: "Flaky laminated pastry wrapped around twin batons of single-origin dark chocolate with flaky sea salt.",
    icon: "pastry"
  },
  {
    id: "country-boule",
    name: "Country Sourdough Boule",
    category: "sourdough",
    price: 9.5,
    tag: "36h Wild Levain",
    tagTone: "sage",
    description: "Caramelized chestnut crust with an open, custard-soft crumb milled from organic Red Fife & heritage wheat.",
    icon: "loaf"
  },
  {
    id: "seeded-rye",
    name: "Toasted Sesame & Flax Batard",
    category: "sourdough",
    price: 10.25,
    tag: "Vegan",
    tagTone: "sage",
    description: "Nutty sourdough encrusted in golden sesame, brown flax, and sunflower seeds with deep roasted depth.",
    icon: "loaf"
  },
  {
    id: "rosemary-focaccia",
    name: "Olive & Rosemary Focaccia",
    category: "sourdough",
    price: 7.5,
    tag: "Cold-Pressed EVOO",
    tagTone: "sage",
    description: "Pillow-soft slab dimpled with Kalamata olives, garden rosemary needles, and flaky Maldon salt.",
    icon: "focaccia"
  },
  {
    id: "pistachio-tart",
    name: "Pistachio & Raspberry Tart",
    category: "tarts",
    price: 7.75,
    tag: "Seasonal Fruit",
    tagTone: "berry",
    description: "Crisp pate sucree shell filled with roasted Bronte pistachio frangipane, whipped mascarpone & fresh berries.",
    icon: "tart"
  },
  {
    id: "chocolate-babka",
    name: "Hazelnut Chocolate Babka",
    category: "tarts",
    price: 6.5,
    tag: "Small Batch",
    tagTone: "berry",
    description: "Braided enriched dough ribbons swirled with toasted hazelnut gianduja and cinnamon streusel.",
    icon: "cake"
  },
  {
    id: "honey-oat-latte",
    name: "Wildflower Honey Oat Latte",
    category: "coffee",
    price: 5.75,
    tag: "Double Espresso",
    tagTone: "",
    description: "Velvety micro-foamed oat milk pulled over seasonal roast espresso and raw wildflower honey.",
    icon: "coffee"
  }
];

const BOX_ITEMS = {
  "morning-box": {
    id: "morning-box",
    name: "The Morning Pastry Box (6 pcs)",
    price: 24.0
  },
  "bread-share": {
    id: "bread-share",
    name: "Weekend Bread Share",
    price: 19.0
  }
};

const ICON_SVGS = {
  croissant: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M8 29C8 19 16 12 24 12C32 12 40 19 40 29C40 33 36 35 32 34C29 33 26 34 24 34C22 34 19 33 16 34C12 35 8 33 8 29Z" fill="#DF8F48" stroke="#7A3817" stroke-width="2"/>
      <path d="M18 15V33M24 13V34M30 15V33" stroke="#7A3817" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  knot: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="15" fill="#D57D3D" stroke="#6E3012" stroke-width="2"/>
      <path d="M24 13C31 13 33 22 28 27C23 32 15 30 15 23C15 17 22 15 26 19" stroke="#6E3012" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M16 19Q24 14 32 20" stroke="#FFF6EA" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  pastry: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="9" y="14" width="30" height="20" rx="6" fill="#D58240" stroke="#6E3012" stroke-width="2"/>
      <line x1="16" y1="15" x2="16" y2="33" stroke="#7E3914" stroke-width="2"/>
      <line x1="32" y1="15" x2="32" y2="33" stroke="#7E3914" stroke-width="2"/>
      <circle cx="20" cy="30" r="2.2" fill="#3D1F13"/>
      <circle cx="28" cy="30" r="2.2" fill="#3D1F13"/>
    </svg>`,
  loaf: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="26" rx="17" ry="12" fill="#BA642E" stroke="#682E11" stroke-width="2"/>
      <path d="M13 24Q24 16 35 24" stroke="#F9EAD5" stroke-width="3" stroke-linecap="round"/>
      <path d="M19 20L21 23M24 18L25 22M29 20L30 23" stroke="#682E11" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  focaccia: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="9" y="14" width="30" height="20" rx="5" fill="#DDA059" stroke="#7C471E" stroke-width="2"/>
      <circle cx="17" cy="21" r="2.2" fill="#5D744A"/>
      <circle cx="26" cy="26" r="2.2" fill="#4A342B"/>
      <circle cx="31" cy="20" r="2" fill="#5D744A"/>
      <circle cx="19" cy="29" r="1.5" fill="#FFF8EE"/>
    </svg>`,
  tart: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="15" fill="#C98A4B" stroke="#7A491E" stroke-width="2"/>
      <circle cx="24" cy="24" r="11" fill="#8BA878"/>
      <circle cx="20" cy="21" r="3.5" fill="#A62B3D"/>
      <circle cx="28" cy="21" r="3.5" fill="#B83548"/>
      <circle cx="24" cy="28" r="3.5" fill="#942334"/>
    </svg>`,
  cake: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M10 34H38V21C38 17 32 14 24 14C16 14 10 17 10 21V34Z" fill="#9E5227" stroke="#5A280E" stroke-width="2"/>
      <path d="M14 26Q20 20 24 26Q28 32 34 26" stroke="#3B1D11" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  coffee: `
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="23" cy="26" r="13" fill="#FFFDF9" stroke="#7D4929" stroke-width="2"/>
      <circle cx="23" cy="26" r="9.5" fill="#7D4929"/>
      <path d="M35 23C40 23 40 29 35 29" stroke="#7D4929" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M23 20C20 23 20 26 23 31C26 26 26 23 23 20Z" fill="#F6EADF"/>
    </svg>`
};

const state = {
  category: "all",
  bag: new Map()
};

const els = {
  menuGrid: document.getElementById("menuGrid"),
  filterButtons: document.querySelectorAll(".filter-pill"),
  bagTrigger: document.getElementById("bagTrigger"),
  bagCount: document.getElementById("bagCount"),
  bagDrawer: document.getElementById("bagDrawer"),
  drawerBackdrop: document.getElementById("drawerBackdrop"),
  closeBagBtn: document.getElementById("closeBagBtn"),
  bagItems: document.getElementById("bagItems"),
  bagFooter: document.getElementById("bagFooter"),
  bagSubtotal: document.getElementById("bagSubtotal"),
  pickupWindow: document.getElementById("pickupWindow"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  quickAddBoxBtn: document.getElementById("quickAddBoxBtn"),
  toast: document.getElementById("toast"),
  menuToggle: document.getElementById("menuToggle"),
  navLinks: document.getElementById("navLinks"),
  cakeForm: document.getElementById("cakeForm"),
  cakeDate: document.getElementById("cakeDate"),
  cakeFeedback: document.getElementById("cakeFeedback"),
  newsletterForm: document.getElementById("newsletterForm"),
  newsletterEmail: document.getElementById("newsletterEmail"),
  newsletterFeedback: document.getElementById("newsletterFeedback"),
  scheduleCards: document.querySelectorAll(".schedule-card"),
  currentYear: document.getElementById("currentYear")
};

let toastTimer = null;

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove("is-visible");
  }, 2600);
}

function renderMenu() {
  const filtered =
    state.category === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === state.category);

  els.menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card">
        <div>
          <div class="menu-card-top">
            <div class="menu-icon-wrap">${ICON_SVGS[item.icon] || ICON_SVGS.croissant}</div>
            <span class="menu-tag ${item.tagTone}">${item.tag}</span>
          </div>
          <h3>${item.name}</h3>
          <p class="menu-desc">${item.description}</p>
        </div>
        <div class="menu-card-footer">
          <span class="menu-price">${formatCurrency(item.price)}</span>
          <button type="button" class="btn-add" data-add-id="${item.id}">+ Add to Bag</button>
        </div>
      </article>`
    )
    .join("");
}

function addItemToBag(item) {
  const existing = state.bag.get(item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.set(item.id, { ...item, qty: 1 });
  }
  updateBagUI();
  showToast(`Added ${item.name} to your pre-order bag`);
}

function adjustQuantity(id, delta) {
  const entry = state.bag.get(id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    state.bag.delete(id);
  }
  updateBagUI();
}

function updateBagUI() {
  let totalCount = 0;
  let subtotal = 0;

  state.bag.forEach((entry) => {
    totalCount += entry.qty;
    subtotal += entry.price * entry.qty;
  });

  els.bagCount.textContent = String(totalCount);
  els.bagSubtotal.textContent = formatCurrency(subtotal);

  if (state.bag.size === 0) {
    els.bagItems.innerHTML = `
      <div class="empty-bag">
        <strong>Your oven bag is empty</strong>
        Add croissants, warm loaves, or a morning pastry box to reserve for pickup.
      </div>`;
    els.checkoutBtn.disabled = true;
    els.checkoutBtn.style.opacity = "0.55";
    return;
  }

  els.checkoutBtn.disabled = false;
  els.checkoutBtn.style.opacity = "1";

  els.bagItems.innerHTML = Array.from(state.bag.values())
    .map(
      (entry) => `
      <div class="bag-item">
        <div class="bag-item-info">
          <h4>${entry.name}</h4>
          <span>${formatCurrency(entry.price)} each</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-id="${entry.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
          <span class="qty-val">${entry.qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${entry.id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>`
    )
    .join("");
}

function openBagDrawer() {
  els.bagDrawer.hidden = false;
  els.drawerBackdrop.hidden = false;
  els.bagTrigger.setAttribute("aria-expanded", "true");
  els.closeBagBtn.focus();
}

function closeBagDrawer() {
  els.bagDrawer.hidden = true;
  els.drawerBackdrop.hidden = true;
  els.bagTrigger.setAttribute("aria-expanded", "false");
}

function highlightNextOvenWave() {
  const now = new Date();
  const decimalHour = now.getHours() + now.getMinutes() / 60;
  let highlighted = false;

  els.scheduleCards.forEach((card) => {
    card.classList.remove("is-next");
    const waveHour = Number(card.dataset.hour);
    if (!highlighted && decimalHour <= waveHour) {
      card.classList.add("is-next");
      const badge = card.querySelector(".batch-status");
      if (badge) badge.textContent = "Up Next";
      highlighted = true;
    }
  });

  if (!highlighted && els.scheduleCards.length > 0) {
    els.scheduleCards[0].classList.add("is-next");
    const badge = els.scheduleCards[0].querySelector(".batch-status");
    if (badge) badge.textContent = "Tomorrow 6:30 AM";
  }
}

function setupCakeMinDate() {
  if (!els.cakeDate) return;
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 2);
  const iso = minDate.toISOString().split("T")[0];
  els.cakeDate.min = iso;
  els.cakeDate.value = iso;
}

// Event Listeners
els.filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.category = btn.dataset.category || "all";
    els.filterButtons.forEach((pill) => {
      const active = pill === btn;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
    renderMenu();
  });
});

els.menuGrid.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-add-id]");
  if (!btn) return;
  const item = MENU_ITEMS.find((entry) => entry.id === btn.dataset.addId);
  if (item) addItemToBag(item);
});

document.querySelectorAll(".add-box-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const box = BOX_ITEMS[btn.dataset.id];
    if (box) addItemToBag(box);
  });
});

if (els.quickAddBoxBtn) {
  els.quickAddBoxBtn.addEventListener("click", () => {
    addItemToBag(BOX_ITEMS["morning-box"]);
    openBagDrawer();
  });
}

els.bagItems.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-qty-id]");
  if (!btn) return;
  adjustQuantity(btn.dataset.qtyId, Number(btn.dataset.delta));
});

els.bagTrigger.addEventListener("click", openBagDrawer);
els.closeBagBtn.addEventListener("click", closeBagDrawer);
els.drawerBackdrop.addEventListener("click", closeBagDrawer);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !els.bagDrawer.hidden) {
    closeBagDrawer();
  }
});

els.checkoutBtn.addEventListener("click", () => {
  if (state.bag.size === 0) return;
  const code = `BB-${Math.floor(1000 + Math.random() * 9000)}`;
  const windowLabel = els.pickupWindow.value;
  const total = els.bagSubtotal.textContent;

  state.bag.clear();
  updateBagUI();

  els.bagItems.innerHTML = `
    <div class="order-receipt">
      <h4>Pre-Order Confirmed &middot; #${code}</h4>
      <p>Your bakes (${total}) are scheduled for <strong>${windowLabel}</strong> at 248 Maplewood Lane. Show code <strong>#${code}</strong> at the express shelf.</p>
    </div>`;
  showToast(`Order #${code} reserved for pickup!`);
});

// Mobile Navigation
els.menuToggle.addEventListener("click", () => {
  const isOpen = els.navLinks.classList.toggle("is-open");
  els.menuToggle.setAttribute("aria-expanded", String(isOpen));
});

els.navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    els.navLinks.classList.remove("is-open");
    els.menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Custom Cake Inquiry Form
els.cakeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = els.cakeForm.name.value.trim();
  const email = els.cakeForm.email.value.trim();
  const flavor = els.cakeForm.flavor.value;
  const date = els.cakeForm.date.value;

  if (!name || !email || !email.includes("@") || !date) {
    els.cakeFeedback.className = "form-feedback error";
    els.cakeFeedback.textContent = "Please enter your name, a valid email, and preferred pickup date.";
    return;
  }

  const ref = `CAKE-${Math.floor(100 + Math.random() * 900)}`;
  els.cakeFeedback.className = "form-feedback success";
  els.cakeFeedback.textContent = `Request #${ref} received for ${name}! Our pastry chef will confirm your ${flavor} cake for ${date} at ${email}.`;
  els.cakeForm.reset();
  setupCakeMinDate();
  showToast("Custom cake inquiry submitted!");
});

// Newsletter Form
els.newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = els.newsletterEmail.value.trim();
  if (!email || !email.includes("@")) {
    els.newsletterFeedback.textContent = "Please enter a valid email address.";
    return;
  }
  els.newsletterFeedback.textContent = "Welcome to the Bake Club! Watch for Sunday's seasonal menu note.";
  els.newsletterForm.reset();
});

// Initialize
if (els.currentYear) {
  els.currentYear.textContent = String(new Date().getFullYear());
}
renderMenu();
updateBagUI();
highlightNextOvenWave();
setupCakeMinDate();
