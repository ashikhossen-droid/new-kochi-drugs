/**
 * নিউ কচি ড্রাগস্ সেন্টার (New Kochi Drugs Centre) - Main Application Engine
 * ঈশ্বরদী, পাবনা | প্রোপাইটার: মো: মোস্তফা কামাল
 * হটলাইন ও হোয়াটসঅ্যাপ: 01712-290294
 */

// Utility: Convert Bengali numerals (০-৯) to standard digits (0-9)
function normalizeBengaliNumerals(str) {
  if (!str) return "";
  const bnToEnMap = {
    '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
    '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9'
  };
  return String(str).replace(/[০-৯]/g, d => bnToEnMap[d] !== undefined ? bnToEnMap[d] : d);
}

// ==========================================================================
// 🛡️ SECURITY & SANITIZATION UTILITIES (XSS, INJECTION & PRIVACY DEFENSE)
// ==========================================================================
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/`/g, "&#96;");
}

function sanitizeInput(str) {
  if (!str) return "";
  return String(str).replace(/<[^>]*>?/gm, "").trim();
}

function sanitizeUrl(url) {
  if (!url) return "";
  const clean = String(url).trim();
  const lower = clean.toLowerCase();
  if (lower.startsWith("javascript:") || 
      lower.startsWith("vbscript:") || 
      lower.startsWith("data:text/html")) {
    return "#";
  }
  return clean;
}

// Application State
const STATE = {
  products: [],
  cart: [],
  activeCategory: "all",
  activeCompany: "all",
  rxFilter: "all", // "all" | "rx" | "otc"
  searchQuery: "",
  visibleLimit: 16,
  couponDiscount: 0,
  activeCouponCode: "",
  selectedDivision: "রাজশাহী",
  selectedDistrict: "pabna", // Default to Pabna & Ishwardi Local
  selectedThana: "ঈশ্বরদী (সদর / পোস্ট অফিস মোড় / হাসপাতাল রোড)",
  paymentMethod: "cod",
  orders: [],
  currentPrescriptionData: null,
  currentPrescriptionName: null,
  // Temporary card state for each product: { [productId]: { unit: 'piece'|'strip', qty: 1 } }
  productCardState: {}
};

// Bangla Phonetic & Keyword Search Intelligence Map
const BANGLA_SEARCH_MAP = {
  "নাপা": ["napa", "paracetamol"],
  "প্যারাসিটামল": ["paracetamol", "napa", "ace"],
  "প্যারাসিটমল": ["paracetamol", "napa", "ace"],
  "এসি": ["ace", "paracetamol"],
  "সেকলো": ["seclo", "omeprazole"],
  "সার্জেল": ["sergel", "esomeprazole"],
  "সারজেল": ["sergel", "esomeprazole"],
  "ম্যাক্সপ্রো": ["maxpro", "esomeprazole"],
  "প্যান্টোনিক্স": ["pantonix", "pantoprazole"],
  "পেন্টোনিক্স": ["pantonix", "pantoprazole"],
  "ফিনিক্স": ["finix", "rabeprazole"],
  "গ্যাস্ট্রিক": ["gastric", "omeprazole", "esomeprazole", "pantoprazole", "rabeprazole", "seclo", "sergel", "maxpro"],
  "গ্যাস": ["gastric", "omeprazole", "esomeprazole", "pantoprazole"],
  "এসিডিটি": ["gastric", "antacid"],
  "ব্যথা": ["pain", "paracetamol", "aceclofenac", "naproxen", "diclofenac"],
  "মাথাব্যথা": ["pain", "paracetamol", "napa extra", "ace power"],
  "জ্বর": ["pain", "paracetamol", "napa", "ace"],
  "কাশি": ["respiratory", "cough", "syrup", "montelukast", "fexo", "sualin", "basok", "tulsi"],
  "কফ": ["respiratory", "cough", "syrup", "basok", "advasil"],
  "হাঁপানি": ["respiratory", "asthma", "montelukast", "monas", "inhaler"],
  "শ্বাসকষ্ট": ["respiratory", "asthma", "montelukast", "inhaler", "salbutamol"],
  "অ্যালার্জি": ["respiratory", "allergy", "fexo", "bilastine", "cetirizine", "alatrol"],
  "এলার্জি": ["respiratory", "allergy", "fexo", "bilastine", "cetirizine", "alatrol"],
  "অ্যান্টিবায়োটিক": ["antibiotic", "cefixime", "azithromycin", "cef-3", "zimax"],
  "ক্যালসিয়াম": ["vitamins", "calcium", "coralcal", "calbo", "calcin"],
  "ক্যালসিয়াম": ["vitamins", "calcium", "coralcal", "calbo", "calcin"],
  "ভিটামিন": ["vitamins", "vitamin", "filwel", "b-50", "bicozin", "neobion", "d-rise"],
  "জিংক": ["zinc", "xinc", "smc zinc"],
  "স্যালাইন": ["baby_care", "orsaline", "saline", "smc"],
  "ওরস্যালাইন": ["baby_care", "orsaline", "saline", "smc"],
  "শিশু": ["baby_care", "pediatric", "drops", "syrup"],
  "বাচ্চা": ["baby_care", "pediatric", "drops", "syrup"],
  "ডায়াবেটিস": ["diabetes", "metformin", "comet", "linatab", "accu-chek"],
  "সুগার": ["diabetes", "sugar", "accu-chek", "strips"],
  "প্রেশার": ["cardiac", "blood pressure", "osartil", "cardibis", "bipress", "omron"],
  "প্রেসার": ["cardiac", "blood pressure", "osartil", "cardibis", "bipress", "omron"],
  "হার্ট": ["cardiac", "osartil", "cardibis", "angilock"],
  "ঘুম": ["neuro", "sleep", "disopan", "clonapam", "tryptin"],
  "দুশ্চিন্তা": ["neuro", "anxiety", "frenxit", "disopan", "anxit"],
  "নার্ভ": ["neuro", "pregaba", "pregabalin", "neurovance", "neobion"],
  "চোখ": ["skin_eye", "eye", "opticlor", "moxiten", "tear"],
  "কান": ["skin_eye", "ear", "otorex", "ciprocin"],
  "চর্ম": ["skin_eye", "skin", "dermasol", "clobet", "neosten"],
  "দাদ": ["skin_eye", "antifungal", "neosten", "micoderm"],
  "চুলকানি": ["skin_eye", "dermasol", "econate"],
  "পোড়া": ["skin_eye", "burnsil", "silverene"],
  "স্যাভলন": ["skin_eye", "savlon", "antiseptic"],
  "হ্যান্ড স্যানিটাইজার": ["skin_eye", "hexisol"],
  "হামদর্দ": ["herbal", "hamdard"],
  "সাফী": ["herbal", "safi"],
  "সাফি": ["herbal", "safi"],
  "সিনকারা": ["herbal", "cinkara"],
  "সুয়ালিন": ["herbal", "sualin"],
  "সুয়ালিন": ["herbal", "sualin"],
  "রুহ আফজা": ["herbal", "rooh afza"],
  "সার্জিক্যাল": ["surgical", "omron", "yuwell", "accu-chek", "bandage", "gauge", "mask"],
  "বিপি মেশিন": ["surgical", "omron", "bp monitor"],
  "মাস্ক": ["surgical", "mask"],
  "গ্লাভস": ["surgical", "gloves"],
  "সিরিঞ্জ": ["surgical", "syringe", "jmi"]
};

// Available coupons
const COUPONS = {
  "HEALTH10": { discountPercent: 10, label: "১০% বিশেষ মূল্যছাড়" },
  "OSHUDH5": { discountPercent: 5, label: "৫% স্বাগতম ছাড়" },
  "EID50": { discountFixed: 50, label: "৳৫০ ফ্ল্যাট ডিসকাউন্ট" }
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  try {
    initData();
    setupEventListeners();
    renderCategories();
    renderCompanies();
    renderDivisionDropdown();
    renderDistrictsDropdown();
    renderThanasDropdown();
    renderProducts();
    updateCartUI();
    updateAdminHeaderUI();
    updateAdminInventoryBadge();
    updateAdminOrdersBadge();
    initFirebaseRealtimeSync();
    checkSecretAdminTrigger();
    syncStickyCategoryOffset();
    window.addEventListener("hashchange", checkSecretAdminTrigger);
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncStickyCategoryOffset, 100);
    });
  } catch (err) {
    console.error("Initialization error:", err);
    if (!STATE.products || STATE.products.length === 0) {
      STATE.products = typeof INITIAL_MEDICINES !== "undefined" ? [...INITIAL_MEDICINES] : [];
    }
    renderProducts();
    updateCartUI();
    updateAdminHeaderUI();
    updateAdminOrdersBadge();
    checkSecretAdminTrigger();
  }
});

// Database Schema & Version Control
const DB_VERSION = "18.0_UI_UX_PRO_DELIVERY";

// Load or initialize local storage
function initData() {
  const currentDbVersion = localStorage.getItem("oshudh_db_version");
  const storedProducts = localStorage.getItem("oshudh_products");

  if (storedProducts && currentDbVersion === DB_VERSION) {
    try {
      const parsed = JSON.parse(storedProducts);
      if (Array.isArray(parsed) && parsed.length >= 400) {
        STATE.products = parsed;
      } else {
        STATE.products = [...INITIAL_MEDICINES];
      }
    } catch (e) {
      STATE.products = [...INITIAL_MEDICINES];
    }
  } else {
    // Fresh upgrade with massive 500+ DIMS & Medex medicine dataset
    STATE.products = [...INITIAL_MEDICINES];
    localStorage.setItem("oshudh_db_version", DB_VERSION);
    saveProductsToStorage();
  }

  const storedOrders = localStorage.getItem("oshudh_orders");
  if (storedOrders) {
    try {
      const parsedOrders = JSON.parse(storedOrders);
      STATE.orders = Array.isArray(parsedOrders) ? parsedOrders : [];
    } catch (e) {
      STATE.orders = [];
    }
  }

  const storedCart = localStorage.getItem("oshudh_cart");
  if (storedCart) {
    try {
      const parsedCart = JSON.parse(storedCart);
      STATE.cart = Array.isArray(parsedCart) ? parsedCart.filter(item => item && item.brandName && item.qty > 0) : [];
    } catch (e) {
      STATE.cart = [];
    }
  }

  // Initialize product card states
  STATE.products.forEach(p => {
    if (!STATE.productCardState[p.id]) {
      STATE.productCardState[p.id] = {
        unit: "piece", // default unit
        qty: 1
      };
    }
  });
}

function saveProductsToStorage() {
  try {
    localStorage.setItem("oshudh_products", JSON.stringify(STATE.products));
  } catch (err) {
    console.warn("localStorage quota exceeded while saving products:", err);
  }
}

function saveCartToStorage() {
  localStorage.setItem("oshudh_cart", JSON.stringify(STATE.cart));
}

function saveOrdersToStorage() {
  localStorage.setItem("oshudh_orders", JSON.stringify(STATE.orders));
}

// Clear all active search queries and filters (used by empty state & reset buttons)
function clearAllFiltersAndSearch() {
  STATE.searchQuery = "";
  STATE.activeCategory = "all";
  STATE.activeCompany = "all";
  STATE.rxFilter = "all";
  STATE.visibleLimit = 16;
  const allBtn = document.getElementById("rxFilterAllBtn");
  const rxBtn = document.getElementById("rxFilterRxBtn");
  const otcBtn = document.getElementById("rxFilterOtcBtn");
  if (allBtn) {
    allBtn.setAttribute("aria-pressed", "true");
    allBtn.className = "px-3 py-1.5 rounded-lg transition-all font-bold cursor-pointer bg-white text-slate-900 shadow-2xs";
  }
  if (rxBtn) {
    rxBtn.setAttribute("aria-pressed", "false");
    rxBtn.className = "px-3 py-1.5 rounded-lg transition-all text-rose-700 hover:text-rose-900 cursor-pointer flex items-center gap-1";
  }
  if (otcBtn) {
    otcBtn.setAttribute("aria-pressed", "false");
    otcBtn.className = "px-3 py-1.5 rounded-lg transition-all text-emerald-800 hover:text-emerald-950 cursor-pointer flex items-center gap-1";
  }
  const searchInput = document.getElementById("searchInput");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const clearMobBtn = document.getElementById("clearMobileSearchBtn");
  if (searchInput) searchInput.value = "";
  if (mobileSearchInput) mobileSearchInput.value = "";
  if (clearBtn) clearBtn.classList.add("hidden");
  if (clearMobBtn) clearMobBtn.classList.add("hidden");
  renderCategories();
  renderCompanies();
  renderProducts();
}

// Sync sticky category bar top offset with actual header height
function syncStickyCategoryOffset() {
  const header = document.querySelector("header");
  const stickyCat = document.getElementById("stickyCategorySection");
  if (header && stickyCat) {
    stickyCat.style.top = `${header.offsetHeight}px`;
  }
}

// Clear search input only (keep active category/company filters)
function clearSearchInputOnly() {
  const searchInput = document.getElementById("searchInput");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const clearMobBtn = document.getElementById("clearMobileSearchBtn");
  if (searchInput) searchInput.value = "";
  if (mobileSearchInput) mobileSearchInput.value = "";
  if (clearBtn) clearBtn.classList.add("hidden");
  if (clearMobBtn) clearMobBtn.classList.add("hidden");
  STATE.searchQuery = "";
  STATE.visibleLimit = 16;
  renderProducts();
}
window.clearSearchInputOnly = clearSearchInputOnly;

// Setup Event Listeners
function setupEventListeners() {
  // Desktop & Mobile Search Inputs with instant two-way synchronization
  const searchInput = document.getElementById("searchInput");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const clearMobileSearchBtn = document.getElementById("clearMobileSearchBtn");

  function onSearchInput(query, sourceInput) {
    STATE.searchQuery = query.trim().toLowerCase();
    STATE.visibleLimit = 16;
    if (sourceInput === searchInput && mobileSearchInput) {
      mobileSearchInput.value = query;
    } else if (sourceInput === mobileSearchInput && searchInput) {
      searchInput.value = query;
    }
    const hasQuery = query.trim().length > 0;
    if (clearSearchBtn) clearSearchBtn.classList.toggle("hidden", !hasQuery);
    if (clearMobileSearchBtn) clearMobileSearchBtn.classList.toggle("hidden", !hasQuery);
    renderProducts();
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => onSearchInput(e.target.value, searchInput));
  }
  if (mobileSearchInput) {
    mobileSearchInput.addEventListener("input", (e) => onSearchInput(e.target.value, mobileSearchInput));
  }

  // Modal Focus Management & Accessibility Helpers
  const modalFocusStack = [];

  function getActiveModal() {
    const cartDrawer = document.getElementById("cartDrawer");
    if (cartDrawer && cartDrawer.classList.contains("open")) {
      return cartDrawer;
    }
    const modalIds = [
      "allCategoriesModal",
      "adminEditProductModal",
      "adminPrescriptionModal",
      "adminLoginModal",
      "quickViewModal",
      "checkoutModal",
      "orderSuccessModal",
      "adminModal",
      "pwaInstallModal"
    ];
    for (const id of modalIds) {
      const el = document.getElementById(id);
      if (el && !el.classList.contains("hidden")) {
        return el;
      }
    }
    return null;
  }

  function trapFocusInModal(modalEl, e) {
    if (e.key !== "Tab") return;
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusableElements = Array.from(modalEl.querySelectorAll(focusableSelector)).filter(el => {
      return el.offsetParent !== null && window.getComputedStyle(el).visibility !== "hidden";
    });
    if (focusableElements.length === 0) {
      e.preventDefault();
      return;
    }
    const firstEl = focusableElements[0];
    const lastEl = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstEl || !modalEl.contains(document.activeElement)) {
        e.preventDefault();
        lastEl.focus();
      }
    } else {
      if (document.activeElement === lastEl || !modalEl.contains(document.activeElement)) {
        e.preventDefault();
        firstEl.focus();
      }
    }
  }

  window.onModalOpen = function(modalEl) {
    if (document.activeElement && document.activeElement !== document.body) {
      modalFocusStack.push(document.activeElement);
    }
    if (!modalEl) return;
    setTimeout(() => {
      if (modalEl.id === "adminModal") {
        const adminSearch = document.getElementById("adminProductSearchInput");
        if (adminSearch) { adminSearch.focus(); return; }
      }
      const focusable = modalEl.querySelector('input:not([disabled]):not([type="hidden"]), button:not([disabled]), [href]');
      if (focusable) focusable.focus();
    }, 50);
  };

  window.onModalClose = function() {
    const prevEl = modalFocusStack.pop();
    if (prevEl && typeof prevEl.focus === "function") {
      try {
        prevEl.focus();
      } catch (_) {}
    }
  };

  // Global Escape key dismiss & Tab focus trap for all active modals and cart drawer
  document.addEventListener("keydown", (e) => {
    const activeModal = getActiveModal();
    if (activeModal && e.key === "Tab") {
      trapFocusInModal(activeModal, e);
      return;
    }

    if (e.key === "Escape") {
      const cartDrawer = document.getElementById("cartDrawer");
      if (cartDrawer && cartDrawer.classList.contains("open")) {
        toggleCartDrawer(false);
        return;
      }
      const modals = [
        { id: "allCategoriesModal", close: closeAllCategoriesModal },
        { id: "adminEditProductModal", close: closeEditProductModal },
        { id: "adminPrescriptionModal", close: closePrescriptionModal },
        { id: "adminLoginModal", close: closeAdminLoginModal },
        { id: "quickViewModal", close: closeQuickView },
        { id: "checkoutModal", close: closeCheckout },
        { id: "orderSuccessModal", close: closeOrderConfirmation },
        { id: "adminModal", close: closeAdminModal },
        { id: "pwaInstallModal", close: closePwaModal }
      ];
      for (const m of modals) {
        const el = document.getElementById(m.id);
        if (el && !el.classList.contains("hidden")) {
          m.close();
          break;
        }
      }
    }
  });

  // Category filter clicks
  document.getElementById("categoryContainer")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (btn) {
      const category = btn.getAttribute("data-category");
      setCategory(category);
    }
  });

  // Company filter clicks
  document.getElementById("companyContainer")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-company]");
    if (btn) {
      const company = btn.getAttribute("data-company");
      setCompany(company);
    }
  });

  // Division -> District -> Thana cascading selectors
  const divisionSelect = document.getElementById("orderDivision");
  if (divisionSelect) {
    divisionSelect.addEventListener("change", (e) => {
      handleDivisionChange(e.target.value);
    });
  }

  const districtSelect = document.getElementById("orderDistrict");
  if (districtSelect) {
    districtSelect.addEventListener("change", (e) => {
      handleDistrictChange(e.target.value);
    });
  }

  const thanaSelect = document.getElementById("orderThana");
  if (thanaSelect) {
    thanaSelect.addEventListener("change", (e) => {
      STATE.selectedThana = e.target.value;
    });
  }

  // Payment method selection
  document.querySelectorAll('input[name="payment_option"]').forEach(radio => {
    radio.addEventListener("change", (e) => {
      setPaymentMethod(e.target.value);
    });
  });

  // Prescription file upload preview
  const prescriptionInput = document.getElementById("prescriptionInput");
  if (prescriptionInput) {
    prescriptionInput.addEventListener("change", handlePrescriptionUpload);
  }
}

// Check if a medicine requires prescription (Rx) or is Over-The-Counter (OTC)
function isRxMedicine(product) {
  if (!product) return false;
  const cat = (product.category || "").toLowerCase();
  const form = (product.form || "").toLowerCase();
  const generic = (product.genericName || "").toLowerCase();
  // Standard clinical classification according to DGDA & WHO
  if (cat === "antibiotic" || cat === "cardiac" || cat === "neuro" || cat === "diabetes") return true;
  if (cat === "respiratory" && (form.includes("inhaler") || form.includes("rotacap") || generic.includes("budesonide") || generic.includes("salmeterol"))) return true;
  return false;
}

// Category SVG Icons Dictionary for Clinical & Professional Pharmacy Aesthetics
function getCategorySvg(iconName) {
  switch (iconName) {
    case "grid":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>`;
    case "thermometer":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`;
    case "stomach":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`;
    case "heart-pulse":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`;
    case "activity":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`;
    case "shield":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`;
    case "wind":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"/></svg>`;
    case "sun":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`;
    case "smile":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
    case "scissors":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
    case "leaf":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>`;
    case "brain":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`;
    case "eye":
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`;
    default:
      return `<svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`;
  }
}

// Handler for Rx / OTC filter buttons
function setRxFilter(type) {
  STATE.rxFilter = type;
  STATE.visibleLimit = 16;
  
  const allBtn = document.getElementById("rxFilterAllBtn");
  const rxBtn = document.getElementById("rxFilterRxBtn");
  const otcBtn = document.getElementById("rxFilterOtcBtn");
  
  if (allBtn) {
    allBtn.setAttribute("aria-pressed", type === "all" ? "true" : "false");
    allBtn.className = type === "all" 
      ? "px-3 py-1.5 rounded-lg transition-all font-bold cursor-pointer bg-white text-slate-900 shadow-2xs" 
      : "px-3 py-1.5 rounded-lg transition-all text-slate-600 hover:text-slate-900 cursor-pointer";
  }
  if (rxBtn) {
    rxBtn.setAttribute("aria-pressed", type === "rx" ? "true" : "false");
    rxBtn.className = type === "rx" 
      ? "px-3 py-1.5 rounded-lg transition-all font-bold cursor-pointer bg-rose-600 text-white shadow-2xs flex items-center gap-1" 
      : "px-3 py-1.5 rounded-lg transition-all text-rose-700 hover:text-rose-900 cursor-pointer flex items-center gap-1";
  }
  if (otcBtn) {
    otcBtn.setAttribute("aria-pressed", type === "otc" ? "true" : "false");
    otcBtn.className = type === "otc" 
      ? "px-3 py-1.5 rounded-lg transition-all font-bold cursor-pointer bg-emerald-600 text-white shadow-2xs flex items-center gap-1" 
      : "px-3 py-1.5 rounded-lg transition-all text-emerald-800 hover:text-emerald-950 cursor-pointer flex items-center gap-1";
  }
  
  renderProducts();
}

// Categories Rendering
function renderCategories() {
  const container = document.getElementById("categoryContainer");
  if (!container) return;

  container.innerHTML = CATEGORIES.map(cat => {
    const isActive = STATE.activeCategory === cat.id;
    const isAll = cat.id === "all";
    const count = isAll 
      ? STATE.products.length 
      : STATE.products.filter(p => p.category === cat.id).length;

    return `
      <button 
        type="button"
        data-category="${cat.id}"
        aria-label="${cat.name} (${count}টি ওষুধ)"
        class="flex-shrink-0 min-h-[44px] flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 border cursor-pointer ${
          isActive 
            ? "bg-teal-700 text-white border-teal-700 shadow-md shadow-teal-700/25 scale-105 font-bold" 
            : isAll
              ? "bg-teal-50 text-teal-900 border-teal-300 font-bold hover:bg-teal-100"
              : "bg-white text-slate-800 border-slate-200 hover:border-teal-400 hover:bg-teal-50 font-medium"
        }">
        <span class="${isActive ? 'text-white' : 'text-teal-600'} flex-shrink-0" aria-hidden="true">
          ${getCategorySvg(cat.icon)}
        </span>
        <span class="truncate">${cat.name}</span>
        <span class="text-xs px-2 py-0.5 rounded-full font-bold ${
          isActive 
            ? "bg-white/25 text-white" 
            : isAll 
              ? "bg-teal-200/80 text-teal-900" 
              : "bg-slate-100 text-slate-700"
        }">${count}</span>
      </button>
    `;
  }).join("");
}

function setCategory(categoryId) {
  STATE.activeCategory = categoryId;
  STATE.visibleLimit = 16;
  renderCategories();
  renderProducts();

  // Scroll active category button into view inside category container
  setTimeout(() => {
    const activeBtn = document.querySelector(`#categoryContainer button[data-category="${categoryId}"]`);
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, 50);

  const catalogSection = document.getElementById("catalogSection");
  if (catalogSection && window.innerWidth < 768) {
    catalogSection.scrollIntoView({ behavior: "smooth" });
  }
}

// Horizontal Category and Company Navigation Scrolls
function scrollCategoryNav(offset) {
  const container = document.getElementById("categoryContainer");
  if (!container) return;
  container.scrollBy({ left: offset, behavior: "smooth" });
}

function scrollCompanyNav(offset) {
  const container = document.getElementById("companyContainer");
  if (!container) return;
  container.scrollBy({ left: offset, behavior: "smooth" });
}

// All Categories Modal Handlers
function openAllCategoriesModal() {
  const modal = document.getElementById("allCategoriesModal");
  if (!modal) return;
  renderAllCategoriesModal();
  if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeAllCategoriesModal() {
  const modal = document.getElementById("allCategoriesModal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
  if (typeof window.onModalClose === "function") window.onModalClose();
}

function renderAllCategoriesModal() {
  const grid = document.getElementById("allCategoriesModalGrid");
  if (!grid || typeof CATEGORIES === "undefined") return;

  grid.innerHTML = CATEGORIES.map(cat => {
    const isActive = STATE.activeCategory === cat.id;
    const isAll = cat.id === "all";
    const count = isAll 
      ? STATE.products.length 
      : STATE.products.filter(p => p.category === cat.id).length;

    return `
      <div 
        role="button"
        tabindex="0"
        onclick="setCategory('${cat.id}'); closeAllCategoriesModal();"
        onkeydown="if(event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setCategory('${cat.id}'); closeAllCategoriesModal(); }"
        aria-label="${cat.name} (${count}টি ওষুধ)"
        class="p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
          isActive 
            ? 'bg-teal-50 border-teal-600 shadow-sm ring-2 ring-teal-600/30' 
            : 'bg-white border-slate-200 hover:border-teal-500 hover:bg-teal-50/50'
        }">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
            isActive ? 'bg-teal-700 text-white' : 'bg-teal-50 text-teal-700 border border-teal-200/60'
          }">
            ${getCategorySvg(cat.icon)}
          </div>
          <div class="min-w-0">
            <h4 class="text-xs sm:text-sm font-bold text-slate-900 truncate">${cat.name}</h4>
            <p class="text-[11px] text-slate-500 truncate mt-0.5">${cat.desc || ''}</p>
          </div>
        </div>
        <span class="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
          isActive ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'
        }">${count}টি</span>
      </div>
    `;
  }).join("");
}

// Global Aliases for Window Object
window.scrollCategoryNav = scrollCategoryNav;
window.scrollCompanyNav = scrollCompanyNav;
window.openAllCategoriesModal = openAllCategoriesModal;
window.closeAllCategoriesModal = closeAllCategoriesModal;
window.selectCategory = setCategory;

// Netlify Injected Badge Suppressor
function suppressNetlifyBadge() {
  const selectors = [
    '[data-netlify-badge]',
    '.netlify-badge',
    '#netlify-badge',
    'a[href*="netlify.com"][href*="utm_source"]',
    'div[class*="netlify-badge"]'
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      const parent = el.closest('div[style*="fixed"], div[style*="position: fixed"], div[style*="position:fixed"]') || el;
      parent.remove();
    });
  });
}
document.addEventListener("DOMContentLoaded", suppressNetlifyBadge);
window.addEventListener("load", suppressNetlifyBadge);
if (typeof MutationObserver !== "undefined") {
  const netlifyObserver = new MutationObserver(suppressNetlifyBadge);
  netlifyObserver.observe(document.documentElement, { childList: true, subtree: true });
}

// Companies Rendering (Medex Index)
function renderCompanies() {
  const container = document.getElementById("companyContainer");
  if (!container || typeof PHARMA_COMPANIES === "undefined") return;

  container.innerHTML = PHARMA_COMPANIES.map(comp => {
    const isActive = STATE.activeCompany === comp.id;
    const isAll = comp.id === "all";
    const count = isAll
      ? STATE.products.length
      : STATE.products.filter(p => p.companyKey === comp.id || (p.manufacturer && p.manufacturer.toLowerCase().includes(comp.id))).length;

    return `
      <button 
        type="button"
        data-company="${comp.id}"
        aria-label="${comp.shortName || comp.name} (${count}টি ওষুধ)"
        class="flex-shrink-0 min-h-[44px] inline-flex items-center px-3.5 py-2 rounded-xl font-semibold text-xs transition-all border cursor-pointer ${
          isActive 
            ? "bg-slate-900 text-white border-slate-900 shadow-sm scale-105 font-bold" 
            : "bg-slate-100/90 text-slate-800 border-slate-200/80 hover:bg-white hover:border-teal-500 font-medium"
        }">
        <span>${comp.shortName || comp.name}</span>
        ${count > 0 ? `<span class="ml-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-700'}">${count}</span>` : ""}
      </button>
    `;
  }).join("");
}

function setCompany(companyId) {
  STATE.activeCompany = companyId;
  STATE.visibleLimit = 16;
  renderCompanies();
  renderProducts();
}

// Render Cascading 8 Divisions -> 64 Districts -> Thana/Upazila Selectors
function renderDivisionDropdown() {
  const divSelect = document.getElementById("orderDivision");
  if (!divSelect) return;

  const divisions = (typeof BANGLADESH_DIVISIONS !== "undefined" && Array.isArray(BANGLADESH_DIVISIONS))
    ? BANGLADESH_DIVISIONS
    : [...new Set(BANGLADESH_DISTRICTS.map(d => d.division))];

  if (!STATE.selectedDivision || !divisions.includes(STATE.selectedDivision)) {
    const curDistrict = BANGLADESH_DISTRICTS.find(d => d.id === STATE.selectedDistrict);
    STATE.selectedDivision = curDistrict ? curDistrict.division : divisions[0];
  }

  let html = `<option value="">-- বিভাগ নির্বাচন --</option>`;
  divisions.forEach(div => {
    const isSelected = div === STATE.selectedDivision ? "selected" : "";
    html += `<option value="${escapeHtml(div)}" ${isSelected}>${escapeHtml(div)} বিভাগ</option>`;
  });
  divSelect.innerHTML = html;
}

function handleDivisionChange(divisionName) {
  STATE.selectedDivision = divisionName;
  const matchingDistricts = BANGLADESH_DISTRICTS.filter(d => d.division === divisionName);
  if (matchingDistricts.length > 0) {
    const hasCurrent = matchingDistricts.some(d => d.id === STATE.selectedDistrict);
    if (!hasCurrent) {
      // Prioritize Pabna & Ishwardi when Rajshahi is selected
      const preferred = matchingDistricts.find(d => d.id === "pabna") || matchingDistricts[0];
      STATE.selectedDistrict = preferred.id;
    }
  } else {
    STATE.selectedDistrict = "";
  }
  renderDistrictsDropdown();
  renderThanasDropdown();
  updateCheckoutSummary();
}

function renderDistrictsDropdown() {
  const select = document.getElementById("orderDistrict");
  if (!select) return;

  const activeDivision = STATE.selectedDivision;
  const filteredDistricts = activeDivision
    ? BANGLADESH_DISTRICTS.filter(d => d.division === activeDivision)
    : BANGLADESH_DISTRICTS;

  let html = `<option value="">-- জেলা নির্বাচন --</option>`;
  filteredDistricts.forEach(d => {
    const isSelected = d.id === STATE.selectedDistrict ? "selected" : "";
    html += `<option value="${d.id}" ${isSelected}>${d.name} (৳${d.deliveryFee})</option>`;
  });
  select.innerHTML = html;
}

function handleDistrictChange(districtId) {
  STATE.selectedDistrict = districtId;
  const districtObj = BANGLADESH_DISTRICTS.find(d => d.id === districtId);
  if (districtObj && districtObj.division !== STATE.selectedDivision) {
    STATE.selectedDivision = districtObj.division;
    const divSelect = document.getElementById("orderDivision");
    if (divSelect) divSelect.value = STATE.selectedDivision;
  }
  renderThanasDropdown();
  updateCheckoutSummary();
}

function renderThanasDropdown() {
  const select = document.getElementById("orderThana");
  if (!select) return;

  const thanasMap = (typeof BANGLADESH_THANAS !== "undefined") ? BANGLADESH_THANAS : {};
  const list = thanasMap[STATE.selectedDistrict] || [];

  if (list.length === 0) {
    STATE.selectedThana = "";
    select.innerHTML = `<option value="">-- আগে জেলা দিন --</option>`;
    return;
  }

  if (!STATE.selectedThana || !list.includes(STATE.selectedThana)) {
    STATE.selectedThana = list[0];
  }

  let html = `<option value="">-- থানা / উপজেলা --</option>`;
  list.forEach(thana => {
    const isSelected = thana === STATE.selectedThana ? "selected" : "";
    html += `<option value="${escapeHtml(thana)}" ${isSelected}>${escapeHtml(thana)}</option>`;
  });
  select.innerHTML = html;
}

// Render Products Grid with Medex Intelligent Search & Pagination
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const countLabel = document.getElementById("productCountLabel");
  const emptyState = document.getElementById("emptyState");
  const categoryTitle = document.getElementById("currentCategoryTitle");
  const showAllBtn = document.getElementById("showAllBtn");
  const loadMoreContainer = document.getElementById("loadMoreContainer");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  if (!grid) return;

  // Update Category & Company Title
  if (categoryTitle) {
    if (STATE.activeCategory === "all" && STATE.activeCompany === "all") {
      categoryTitle.innerText = "সব ওষুধ একসাথে (Medex & DIMS All Medicines)";
      if (showAllBtn) showAllBtn.classList.add("hidden");
    } else {
      let titleParts = [];
      if (STATE.activeCategory !== "all") {
        const catObj = CATEGORIES.find(c => c.id === STATE.activeCategory);
        if (catObj) titleParts.push(catObj.name);
      }
      if (STATE.activeCompany !== "all") {
        const compObj = PHARMA_COMPANIES.find(c => c.id === STATE.activeCompany);
        if (compObj) titleParts.push(compObj.name);
      }
      categoryTitle.innerText = titleParts.join(" | ") || "নির্বাচিত ওষুধসমূহ";
      if (showAllBtn) showAllBtn.classList.remove("hidden");
    }
  }

  // Expand search query with Bangla phonetic & keyword intelligence mapping
  let expandedSearchQueries = [];
  if (STATE.searchQuery) {
    const q = STATE.searchQuery.trim().toLowerCase();
    expandedSearchQueries.push(q);
    const normalizedDigits = normalizeBengaliNumerals(q);
    if (normalizedDigits && normalizedDigits !== q) {
      expandedSearchQueries.push(normalizedDigits);
    }
    for (const [bKey, engList] of Object.entries(BANGLA_SEARCH_MAP)) {
      if (bKey.includes(q) || q.includes(bKey) || (normalizedDigits && (bKey.includes(normalizedDigits) || normalizedDigits.includes(bKey)))) {
        expandedSearchQueries.push(...engList);
      }
    }
  }

  // Filter products by category, company, Rx/OTC type & search query
  let filtered = STATE.products.filter(p => {
    const matchCategory = STATE.activeCategory === "all" || p.category === STATE.activeCategory;
    const matchCompany = STATE.activeCompany === "all" || p.companyKey === STATE.activeCompany || (p.manufacturer && p.manufacturer.toLowerCase().includes(STATE.activeCompany.toLowerCase()));
    const isRx = isRxMedicine(p);
    const matchRx = STATE.rxFilter === "all" || (STATE.rxFilter === "rx" && isRx) || (STATE.rxFilter === "otc" && !isRx);
    
    if (!matchRx) return false;
    if (!STATE.searchQuery) return matchCategory && matchCompany;

    const brand = p.brandName.toLowerCase();
    const generic = (p.genericName || "").toLowerCase();
    const mfg = (p.manufacturer || "").toLowerCase();
    const cat = (p.category || "").toLowerCase();
    const ind = (p.indication || "").toLowerCase();

    const matchSearch = expandedSearchQueries.some(query => 
      brand.includes(query) || 
      generic.includes(query) || 
      mfg.includes(query) || 
      cat.includes(query) ||
      ind.includes(query)
    );

    return matchCategory && matchCompany && matchSearch;
  });

  // Medex Intelligent Instant Matcher
  // If user searched for ANY medex brand that isn't already present in results, generate it!
  if (STATE.searchQuery && STATE.searchQuery.length >= 2 && typeof MEDEX_INTELLIGENT_DIRECTORY !== "undefined") {
    const query = STATE.searchQuery;
    for (const [key, data] of Object.entries(MEDEX_INTELLIGENT_DIRECTORY)) {
      if (key.includes(query) || query.includes(key)) {
        const alreadyInFiltered = filtered.some(p => p.brandName.toLowerCase().includes(key));
        if (!alreadyInFiltered) {
          const generatedId = `medex-auto-${key}`;
          const generatedMed = {
            id: generatedId,
            brandName: `${key.toUpperCase()} (${data.form})`,
            genericName: data.generic,
            dgdaReg: `DAR: 025-MEDEX-${Math.floor(100 + Math.random() * 900)}`,
            manufacturer: `${data.company} Pharmaceuticals`,
            companyBadge: data.company.toUpperCase(),
            category: data.category,
            form: data.form,
            piecesPerStrip: data.pieces,
            pricePerPiece: data.pricePiece,
            pricePerStrip: data.priceStrip,
            discountPercent: 5,
            stock: 350,
            packType: "box_square",
            packColor: "#0f766e",
            stripColor: "#f0fdfa",
            pillColor: "#ffffff",
            indication: `মেডেক্স ইনডেক্স অনুযায়ী ${data.generic} উপাদানসমৃদ্ধ জেনুইন ওষুধ।`,
            dosage: "ডাক্তারের পরামর্শ অনুযায়ী সেবন করুন।",
            inStock: true
          };
          if (!STATE.productCardState[generatedId]) {
            STATE.productCardState[generatedId] = { unit: "piece", qty: 1 };
          }
          if (!STATE.products.some(p => p.id === generatedId)) {
            STATE.products.push(generatedMed);
          }
          filtered.unshift(generatedMed);
        }
      }
    }
  }

  if (countLabel) {
    if (STATE.activeCategory === "all" && STATE.activeCompany === "all" && !STATE.searchQuery) {
      countLabel.innerText = `দোকানে মোট ${filtered.length} টি ড্রিমস ও মেডেক্স তালিকাভুক্ত ওষুধ প্রদর্শিত হচ্ছে`;
    } else {
      countLabel.innerText = `খোঁজের ভিত্তিতে মোট ${filtered.length} টি ওষুধ পাওয়া গেছে`;
    }
  }

  if (filtered.length === 0) {
    if (emptyState) emptyState.classList.add("hidden");
    if (loadMoreContainer) loadMoreContainer.classList.add("hidden");
    const query = STATE.searchQuery;
    grid.innerHTML = `
      <div class="col-span-full bg-gradient-to-r from-teal-900 via-slate-900 to-emerald-900 text-white rounded-3xl p-6 sm:p-10 text-center shadow-2xl border border-teal-500/30 my-4">
        <div class="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 text-teal-200 shadow-xs"><svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg></div>
        <div class="inline-block px-3 py-1 bg-amber-400 text-slate-900 font-semibold text-xs rounded-full mb-2">
          Medex.com.bd 26,000+ Medicine Finder
        </div>
        <h3 class="text-xl sm:text-2xl font-bold">মেডেক্স ও ড্রিমস স্পেশাল মেডিসিন অন-ডিমান্ড অর্ডার</h3>
        <p class="text-sm text-teal-100 max-w-xl mx-auto mt-2 leading-relaxed">
          ${query ? `আপনি <strong>"${query}"</strong> ওষুধটি খুঁজছেন।` : 'আপনি যে ওষুধটি খুঁজছেন'} এটি মেডেক্স বা ডিজিডিএ তালিকাভুক্ত যেকোনো ওষুধ হলেও আমাদের রেজিস্টার্ড ফার্মাসিস্ট দ্রুত সেন্ট্রাল ডিপো থেকে সংগ্রহ করে ২৪ ঘণ্টার মধ্যে আপনার জেলায় পৌঁছে দেবে।
        </p>
        <div class="mt-6 flex flex-wrap justify-center gap-3">
          <button onclick="requestDIMSMedicine('${query || "জরুরি ওষুধ"}')" class="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/30 transition flex items-center gap-2">
            <span class="flex items-center gap-1.5"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.148.568 4.167 1.558 5.918l-1.654 6.046 6.223-1.632c1.701.928 3.651 1.455 5.727 1.455 6.627 0 12-5.373 12-12 0-6.627-5.373-12-12-12z"/></svg>হোয়াটসঅ্যাপে এখনই অর্ডার দিন</span>
          </button>
          <button onclick="clearAllFiltersAndSearch()" class="min-h-[44px] px-5 py-3 bg-white/15 hover:bg-white/25 text-white font-semibold text-sm rounded-xl transition cursor-pointer">
            সকল ওষুধ দেখুন
          </button>
        </div>
      </div>
    `;
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");

  // Pagination slice
  const displayedProducts = filtered.slice(0, STATE.visibleLimit);

  // Manage Load More Button
  if (loadMoreContainer) {
    if (filtered.length > STATE.visibleLimit) {
      loadMoreContainer.classList.remove("hidden");
      if (loadMoreBtn) {
        loadMoreBtn.innerHTML = `<span>আরও ওষুধ দেখুন (Load More) — আরও ${filtered.length - STATE.visibleLimit}টি বাকি</span>`;
      }
    } else {
      loadMoreContainer.classList.add("hidden");
    }
  }

  grid.innerHTML = displayedProducts.map((product, idx) => {
    const cardState = STATE.productCardState[product.id] || { unit: "piece", qty: 1 };
    const isStrip = cardState.unit === "strip";
    
    // Calculate pricing based on current unit & discount
    const rawPrice = isStrip ? product.pricePerStrip : product.pricePerPiece;
    const hasDiscount = product.discountPercent > 0;
    const discountAmount = hasDiscount ? (rawPrice * product.discountPercent / 100) : 0;
    const finalPrice = Math.round((rawPrice - discountAmount) * 10) / 10;

    // Stock calculation
    const totalPiecesInStock = product.stock;
    const equivalentStrips = Math.floor(product.stock / product.piecesPerStrip);
    const stockAvailableNow = isStrip ? equivalentStrips : totalPiecesInStock;
    const isLowStock = totalPiecesInStock < 30;
    const isOutOfStock = totalPiecesInStock <= 0;

    // Product Visual (Full-bleed eager photo fill + shimmer until loaded, or 3D Packaging fallback)
    const hasPhoto = Boolean(product.imageUrl);
    const loadMode = idx < 12 ? "eager" : "lazy";
    const productVisual = hasPhoto
      ? `<img src="${product.imageUrl}" alt="${escapeHtml(product.brandName)}" loading="${loadMode}" decoding="async" referrerpolicy="no-referrer" class="w-full h-full object-cover scale-[1.12] transition-all duration-300 group-hover:scale-[1.20]" onload="const w=this.closest('.product-img-frame'); if(w){w.classList.remove('animate-pulse','bg-slate-100'); w.classList.add('bg-white');}" onerror="this.onerror=null; const wrap=this.closest('.product-img-frame'); if(wrap){wrap.classList.remove('bg-white','bg-slate-100','animate-pulse','p-0'); wrap.classList.add('bg-gradient-to-b','from-slate-100/90','via-slate-50','to-white','p-1.5','sm:p-2.5');} this.parentElement.innerHTML = getPhotorealisticPack(STATE.products.find(p=>p.id==='${product.id}'));" />`
      : getPhotorealisticPack(product);

    return `
      <div class="medicine-card bg-white rounded-2xl border border-slate-200/80 p-2.5 sm:p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between" id="card-${product.id}">

        <div>
          <!-- Header: Category & Rx/OTC Badge & DGDA Reg -->
          <div class="flex items-center justify-between text-[10px] sm:text-xs text-slate-600 mb-1 sm:mb-2 gap-1.5">
            <div class="flex items-center gap-1.5 truncate">
              ${isRxMedicine(product) 
                ? `<span class="rx-badge flex-shrink-0" title="ডাক্তারের প্রেসক্রিপশন প্রয়োজন"><span class="rx-badge-symbol">℞</span> Rx</span>`
                : `<span class="otc-badge flex-shrink-0" title="প্রেসক্রিপশন ছাড়া সাধারণ ক্রয়যোগ্য">OTC</span>`
              }
              <span class="inline-flex items-center font-semibold px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200/70 truncate max-w-[100px] sm:max-w-none">
                <span class="truncate">${getCategoryBangla(product.category)}</span>
              </span>
            </div>
            <span class="font-mono text-[10px] sm:text-[11px] text-slate-600 font-bold bg-slate-100/90 px-1.5 py-0.5 rounded border border-slate-200/70 hidden xs:inline flex-shrink-0" title="ঔষধ প্রশাসন রেজিস্ট্রেশন">${product.dgdaReg}</span>
          </div>

          <!-- Product Image & Quick Preview Trigger -->
          <div class="product-img-frame relative w-full h-32 sm:h-40 md:h-48 ${hasPhoto ? 'bg-slate-100 animate-pulse p-0' : 'bg-gradient-to-b from-slate-100/90 via-slate-50 to-white p-1.5 sm:p-2.5'} rounded-xl sm:rounded-2xl flex items-center justify-center my-1.5 sm:my-2 cursor-pointer group border border-slate-200/70 shadow-2xs overflow-hidden" onclick="openQuickView('${product.id}')">
            ${hasDiscount ? `<div class="discount-ribbon">${product.discountPercent}% ছাড়</div>` : ""}
            <div class="w-full h-full flex items-center justify-center">
              ${productVisual}
            </div>
            <button class="hidden sm:flex absolute bottom-2 right-2 bg-white/95 hover:bg-white text-slate-800 px-2.5 py-1 rounded-xl text-xs font-bold shadow-md items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity border border-slate-200">
              <svg class="w-3.5 h-3.5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              <span>বিস্তারিত ছবি</span>
            </button>
          </div>

          <!-- Product Titles & Manufacturer -->
          <div class="mt-1 sm:mt-2.5">
            <h3 class="font-bold text-xs sm:text-lg text-slate-900 leading-snug hover:text-teal-700 transition cursor-pointer line-clamp-1" onclick="openQuickView('${product.id}')" title="${product.brandName}">
              ${product.brandName}
            </h3>
            <p class="text-[10px] sm:text-xs text-teal-800 font-semibold line-clamp-1" title="${product.genericName}">${product.genericName}</p>
            <div class="flex items-center gap-1.5 mt-0.5 sm:mt-1">
              <svg class="w-3 h-3 text-teal-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              <p class="text-[9px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wide truncate max-w-[80px] sm:max-w-none">${product.manufacturer}</p>
              <span class="ml-auto text-[8px] sm:text-[10px] text-emerald-800 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-1 flex-shrink-0"><svg class="w-2.5 h-2.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> আসল</span>
            </div>
          </div>

          <!-- Stock Status Badge -->
          <div class="mt-2 sm:mt-3 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-lg text-[10px] sm:text-xs flex items-center justify-between font-semibold ${
            isOutOfStock ? "bg-rose-50 text-rose-800 border border-rose-200" :
            isLowStock ? "bg-amber-50 text-amber-900 border border-amber-200" :
            "bg-emerald-50 text-emerald-900 border border-emerald-200"
          }">
            <span class="flex items-center gap-1">
              ${isOutOfStock
                ? `<svg class="w-3.5 h-3.5 text-rose-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
                : isLowStock
                ? `<svg class="w-3.5 h-3.5 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`
                : `<svg class="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`
              }
              <span class="font-bold hidden xs:inline">স্টক:</span>
            </span>
            <span class="font-bold font-mono text-[10px] sm:text-sm">
              ${isOutOfStock ? "স্টক শেষ!" : `${totalPiecesInStock} পিস ${product.piecesPerStrip > 1 ? `(${equivalentStrips} পাতা)` : ""}`}
            </span>
          </div>

          <!-- Unit Selector -->
          <div class="mt-1.5 sm:mt-3">
            <div class="grid grid-cols-2 gap-1 p-0.5 sm:p-1 bg-slate-100/90 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-medium border border-slate-200/60">
              <button 
                type="button" 
                onclick="setProductCardUnit('${product.id}', 'piece')"
                class="min-h-[44px] py-2 px-1 rounded-md sm:rounded-lg transition-all truncate text-center cursor-pointer ${
                  !isStrip 
                    ? "bg-white text-teal-900 font-bold bg-white text-teal-900 border border-teal-300" 
                    : "text-slate-700 hover:text-slate-950 hover:bg-white/60"
                }">
                ১ পিস (৳${product.pricePerPiece})
              </button>
              <button 
                type="button" 
                onclick="setProductCardUnit('${product.id}', 'strip')"
                class="min-h-[44px] py-2 px-1 rounded-md sm:rounded-lg transition-all truncate text-center cursor-pointer ${
                  isStrip 
                    ? "bg-white text-teal-900 font-bold bg-white text-teal-900 border border-teal-300" 
                    : "text-slate-700 hover:text-slate-950 hover:bg-white/60"
                }">
                ১ পাতা (${product.piecesPerStrip}টি)
              </button>
            </div>
          </div>
        </div>

        <!-- Footer: Pricing, Quantity Counter & Add to Cart -->
        <div class="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-slate-100">
          <!-- Price Display -->
          <div class="flex items-baseline justify-between mb-2 sm:mb-3">
            <div>
              <span class="text-[9px] sm:text-xs text-slate-500 block">মূল্য:</span>
              <div class="flex items-baseline gap-1 sm:gap-2">
                <span class="text-base sm:text-xl font-bold text-slate-900 font-mono">৳${finalPrice}</span>
                ${hasDiscount ? `<span class="text-[10px] sm:text-xs text-slate-500 line-through font-mono">৳${rawPrice}</span>` : ""}
              </div>
            </div>
            ${hasDiscount ? `
              <span class="text-[8px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-1 sm:px-2 py-0.5 rounded">
                -${product.discountPercent}%
              </span>
            ` : ""}
          </div>

          <!-- Quantity Stepper & Add To Cart Button -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2">
            <div class="flex items-center justify-between sm:justify-start border border-slate-200 rounded-lg sm:rounded-xl bg-slate-50 overflow-hidden flex-shrink-0">
              <button 
                type="button"
                aria-label="${product.brandName} পরিমাণ কমান"
                onclick="changeProductCardQty('${product.id}', -1)"
                class="w-10 h-10 sm:w-11 sm:h-11 min-w-[40px] min-h-[44px] flex items-center justify-center text-slate-600 hover:bg-slate-200 active:bg-slate-300 font-bold text-base transition cursor-pointer">
                −
              </button>
              <span class="w-8 text-center text-xs sm:text-sm font-bold font-mono text-slate-800" id="qty-${product.id}">
                ${cardState.qty}
              </span>
              <button 
                type="button"
                aria-label="${product.brandName} পরিমাণ বাড়ান"
                onclick="changeProductCardQty('${product.id}', 1)"
                class="w-10 h-10 sm:w-11 sm:h-11 min-w-[40px] min-h-[44px] flex items-center justify-center text-slate-600 hover:bg-slate-200 active:bg-slate-300 font-bold text-base transition cursor-pointer">
                +
              </button>
            </div>

            <!-- Add to Cart Button -->
            <button 
              type="button"
              aria-label="${product.brandName} কার্টে যোগ করুন"
              onclick="addToCart('${product.id}')"
              ${isOutOfStock ? "disabled" : ""}
              class="w-full sm:flex-1 min-h-[44px] py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                isOutOfStock 
                  ? "bg-slate-200 text-slate-600 cursor-not-allowed" 
                  : "bg-teal-700 hover:bg-teal-800 active:scale-95 text-white"
              }">
              <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
              <span>${isOutOfStock ? "স্টক শেষ" : "কার্টে যোগ"}</span>
            </button>
          </div>
        </div>

      </div>
    `;
  }).join("");
}

// Load more products for pagination
function loadMoreProducts() {
  STATE.visibleLimit += 16;
  renderProducts();
}

// Helpers for Bangla category names
function getCategoryBangla(catKey) {
  const map = {
    cardiac: "কার্ডিয়াক",
    surgical: "সার্জিক্যাল",
    herbal: "হার্বাল",
    gastric: "গ্যাস্ট্রিক",
    pain: "ব্যথানাশক ও জ্বর",
    antibiotic: "অ্যান্টিবায়োটিক",
    diabetes: "ডায়াবেটিস",
    respiratory: "শ্বাসকষ্ট ও অ্যালার্জি",
    vitamins: "ভিটামিন ও খনিজ",
    baby_care: "শিশু স্বাস্থ্য",
    neuro: "স্নায়ুরোগ ও মানসিক",
    skin_eye: "ত্বক ও চোখের ড্রপ"
  };
  return map[catKey] || catKey;
}

// Product Card Unit Switcher
function setProductCardUnit(productId, unit) {
  if (!STATE.productCardState[productId]) {
    STATE.productCardState[productId] = { unit: "piece", qty: 1 };
  }
  STATE.productCardState[productId].unit = unit;
  renderProducts();
}

// Product Card Qty Stepper
function changeProductCardQty(productId, delta) {
  if (!STATE.productCardState[productId]) {
    STATE.productCardState[productId] = { unit: "piece", qty: 1 };
  }
  let current = STATE.productCardState[productId].qty + delta;
  if (current < 1) current = 1;

  // Check against available stock
  const product = STATE.products.find(p => p.id === productId);
  if (product) {
    const isStrip = STATE.productCardState[productId].unit === "strip";
    const requestedPieces = isStrip ? current * product.piecesPerStrip : current;
    if (requestedPieces > product.stock) {
      showToast(`দোকানে আর পর্যাপ্ত স্টক নেই! সর্বোচ্চ ${product.stock} পিস স্টক আছে।`, "warning");
      return;
    }
  }

  STATE.productCardState[productId].qty = current;
  const qtyElem = document.getElementById(`qty-${productId}`);
  if (qtyElem) qtyElem.innerText = current;
}

// ================= CART SYSTEM =================

// Add item to cart
function addToCart(productId) {
  let product = STATE.products.find(p => p.id === productId);
  if (!product && productId && productId.startsWith("medex-auto-") && typeof MEDEX_INTELLIGENT_DIRECTORY !== "undefined") {
    const brandKey = productId.replace("medex-auto-", "").toLowerCase();
    const data = MEDEX_INTELLIGENT_DIRECTORY[brandKey];
    if (data) {
      product = {
        id: productId,
        brandName: `${brandKey.toUpperCase()} (${data.form})`,
        genericName: data.generic,
        dgdaReg: `DAR: 025-MEDEX-${Math.floor(100 + Math.random() * 900)}`,
        manufacturer: `${data.company} Pharmaceuticals`,
        companyBadge: data.company.toUpperCase(),
        category: data.category,
        form: data.form,
        piecesPerStrip: data.pieces,
        pricePerPiece: data.pricePiece,
        pricePerStrip: data.priceStrip,
        discountPercent: 5,
        stock: 350,
        packType: "box_square",
        packColor: "#0f766e",
        stripColor: "#f0fdfa",
        pillColor: "#ffffff",
        indication: `মেডেক্স ইনডেক্স অনুযায়ী ${data.generic} উপাদানসমৃদ্ধ জেনুইন ওষুধ।`,
        dosage: "ডাক্তারের পরামর্শ অনুযায়ী সেবন করুন।",
        inStock: true
      };
      STATE.products.push(product);
      if (!STATE.productCardState[productId]) {
        STATE.productCardState[productId] = { unit: "piece", qty: 1 };
      }
    }
  }

  if (!product) {
    showToast("ওষুধটি খুঁজে পাওয়া যায়নি!", "error");
    return;
  }

  const cardState = STATE.productCardState[productId] || { unit: "piece", qty: 1 };
  const unit = cardState.unit; // 'piece' or 'strip'
  const qty = cardState.qty;

  // Check stock
  const piecesNeeded = unit === "strip" ? qty * product.piecesPerStrip : qty;
  if (piecesNeeded > product.stock) {
    showToast(`দুঃখিত! এই ওষুধের মাত্র ${product.stock} পিস স্টক রয়েছে।`, "error");
    return;
  }

  // Calculate pricing
  const rawUnitPrice = unit === "strip" ? product.pricePerStrip : product.pricePerPiece;
  const discountAmount = product.discountPercent > 0 ? (rawUnitPrice * product.discountPercent / 100) : 0;
  const finalUnitPrice = Math.round((rawUnitPrice - discountAmount) * 10) / 10;

  // Find if already in cart with same unit
  const existingIndex = STATE.cart.findIndex(item => item.productId === productId && item.unit === unit);
  if (existingIndex > -1) {
    const newQty = STATE.cart[existingIndex].qty + qty;
    const totalPieces = unit === "strip" ? newQty * product.piecesPerStrip : newQty;
    if (totalPieces > product.stock) {
      showToast(`কার্টে অলরেডি যোগ করা সহ স্টকের সীমার চেয়ে বেশি হয়ে যাচ্ছে!`, "warning");
      return;
    }
    STATE.cart[existingIndex].qty = newQty;
    STATE.cart[existingIndex].subtotal = Math.round(newQty * finalUnitPrice * 10) / 10;
  } else {
    STATE.cart.push({
      productId: product.id,
      brandName: product.brandName,
      genericName: product.genericName,
      manufacturer: product.manufacturer,
      category: product.category,
      unit: unit,
      piecesPerStrip: product.piecesPerStrip,
      unitPrice: rawUnitPrice,
      finalUnitPrice: finalUnitPrice,
      discountPercent: product.discountPercent,
      qty: qty,
      subtotal: Math.round(qty * finalUnitPrice * 10) / 10,
      imageSvgType: product.imageSvgType
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`"${product.brandName}" কার্টে যোগ করা হয়েছে!`, "success");

  // Animate cart badge
  const badge = document.getElementById("cartCountBadge");
  if (badge) {
    badge.classList.remove("animate-add-bounce");
    void badge.offsetWidth; // trigger reflow
    badge.classList.add("animate-add-bounce");
  }
}

// Update Cart UI (Count, Total, Drawer Content)
function updateCartUI() {
  const totalCount = STATE.cart.reduce((sum, item) => sum + item.qty, 0);
  const rawSubtotal = STATE.cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
  const finalSubtotal = STATE.cart.reduce((sum, item) => sum + item.subtotal, 0);
  const totalSavings = rawSubtotal - finalSubtotal;

  // Header & Mobile dock badges
  const badge = document.getElementById("cartCountBadge");
  const headerTotal = document.getElementById("cartHeaderTotal");
  const mobileBadge = document.getElementById("mobileCartBadge");
  const mobileTotal = document.getElementById("mobileCartTotal");

  if (badge) badge.innerText = totalCount;
  if (headerTotal) headerTotal.innerText = `৳${Math.round(finalSubtotal)}`;
  if (mobileBadge) mobileBadge.innerText = totalCount;
  if (mobileTotal) mobileTotal.innerText = `৳${Math.round(finalSubtotal)}`;

  // Drawer items container
  const drawerList = document.getElementById("cartItemsList");
  const emptyCartState = document.getElementById("emptyCartState");
  const cartCheckoutBtn = document.getElementById("cartCheckoutBtn");
  const cartSummaryBox = document.getElementById("cartSummaryBox");

  if (!drawerList) return;

  if (STATE.cart.length === 0) {
    drawerList.innerHTML = "";
    if (emptyCartState) emptyCartState.classList.remove("hidden");
    if (cartCheckoutBtn) cartCheckoutBtn.disabled = true;
    if (cartSummaryBox) cartSummaryBox.classList.add("hidden");
    return;
  }

  if (emptyCartState) emptyCartState.classList.add("hidden");
  if (cartCheckoutBtn) cartCheckoutBtn.disabled = false;
  if (cartSummaryBox) cartSummaryBox.classList.remove("hidden");

  // Render items
  drawerList.innerHTML = STATE.cart.map((item, index) => {
    return `
      <div class="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between gap-3 transition hover:bg-white hover:shadow-sm">
        <div class="w-12 h-12 flex-shrink-0 bg-white border border-slate-200 rounded-lg p-1.5 flex items-center justify-center">
          ${typeof getProductSvg === "function" ? getProductSvg(item.imageSvgType || item.form || "tablet") : `<svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`}
        </div>
        
        <div class="flex-1 min-w-0">
          <h4 class="font-bold text-sm text-slate-800 truncate">${item.brandName}</h4>
          <div class="flex items-center gap-2 text-xs text-slate-500">
            <span class="inline-block px-1.5 py-0.5 rounded bg-teal-100/70 text-teal-800 font-medium">
              ${item.unit === "strip" ? `১ পাতা (${item.piecesPerStrip}টি)` : "১ পিস"}
            </span>
            <span>৳${item.finalUnitPrice} / এককে</span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <!-- Stepper -->
          <div class="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden text-xs">
            <button 
              type="button"
              aria-label="${item.brandName} পরিমাণ কমান"
              onclick="updateCartItemQty(${index}, -1)" 
              class="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer text-base">−</button>
            <span class="w-8 text-center font-bold font-mono text-xs sm:text-sm">${item.qty}</span>
            <button 
              type="button"
              aria-label="${item.brandName} পরিমাণ বাড়ান"
              onclick="updateCartItemQty(${index}, 1)" 
              class="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer text-base">+</button>
          </div>

          <!-- Total price & Remove -->
          <div class="text-right min-w-[56px]">
            <div class="text-sm font-bold text-slate-900 font-mono">৳${item.subtotal}</div>
            <button 
              type="button"
              aria-label="${item.brandName} কার্ট থেকে মুছে ফেলুন"
              onclick="removeFromCart(${index})" 
              class="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 text-xs text-rose-600 hover:text-rose-800 underline font-bold transition cursor-pointer">মুছুন</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Drawer Summary
  const subtotalElem = document.getElementById("drawerSubtotal");
  const savingsElem = document.getElementById("drawerSavings");
  const couponDiscountElem = document.getElementById("drawerCouponDiscount");
  const totalElem = document.getElementById("drawerTotal");

  if (subtotalElem) subtotalElem.innerText = `৳${Math.round(finalSubtotal)}`;
  if (savingsElem) savingsElem.innerText = `৳${Math.round(totalSavings)}`;

  let grandTotal = finalSubtotal;
  if (STATE.couponDiscount > 0) {
    grandTotal -= STATE.couponDiscount;
    if (grandTotal < 0) grandTotal = 0;
    if (couponDiscountElem) {
      couponDiscountElem.parentElement.classList.remove("hidden");
      couponDiscountElem.innerText = `-৳${STATE.couponDiscount}`;
    }
  } else {
    if (couponDiscountElem) couponDiscountElem.parentElement.classList.add("hidden");
  }

  if (totalElem) totalElem.innerText = `৳${Math.round(grandTotal)}`;
}

// Modify cart item quantity
function updateCartItemQty(index, delta) {
  const item = STATE.cart[index];
  if (!item) return;

  const product = STATE.products.find(p => p.id === item.productId);
  const newQty = item.qty + delta;

  if (newQty <= 0) {
    removeFromCart(index);
    return;
  }

  if (product) {
    const piecesNeeded = item.unit === "strip" ? newQty * item.piecesPerStrip : newQty;
    if (piecesNeeded > product.stock) {
      showToast(`স্টকে সর্বোচ্চ ${product.stock} পিস ওষুধ রয়েছে!`, "warning");
      return;
    }
  }

  item.qty = newQty;
  item.subtotal = Math.round(newQty * item.finalUnitPrice * 10) / 10;
  saveCartToStorage();
  updateCartUI();
}

// Remove single item from cart
function removeFromCart(index) {
  STATE.cart.splice(index, 1);
  saveCartToStorage();
  updateCartUI();
  showToast("ওষুধ কার্ট থেকে সরানো হয়েছে।", "info");
}

// Clear all cart
function clearCart() {
  if (confirm("আপনি কি নিশ্চিত কার্ট খালি করতে চান?")) {
    STATE.cart = [];
    saveCartToStorage();
    updateCartUI();
  }
}

// Cart Drawer open/close
function toggleCartDrawer(open = true) {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  const headerCartBtn = document.getElementById("headerCartBtn");
  const mobileCartBtn = document.getElementById("mobileDockCartBtn");
  if (!drawer || !backdrop) return;

  if (open) {
    if (typeof window.onModalOpen === "function") window.onModalOpen(drawer);
    drawer.classList.remove("closed");
    drawer.classList.add("open");
    backdrop.classList.remove("hidden");
    setTimeout(() => backdrop.classList.remove("opacity-0"), 10);
    document.body.classList.add("overflow-hidden");
    if (headerCartBtn) headerCartBtn.setAttribute("aria-expanded", "true");
    if (mobileCartBtn) mobileCartBtn.setAttribute("aria-expanded", "true");
  } else {
    drawer.classList.remove("open");
    drawer.classList.add("closed");
    backdrop.classList.add("opacity-0");
    if (headerCartBtn) headerCartBtn.setAttribute("aria-expanded", "false");
    if (mobileCartBtn) mobileCartBtn.setAttribute("aria-expanded", "false");
    setTimeout(() => {
      backdrop.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
      if (typeof window.onModalClose === "function") window.onModalClose();
    }, 300);
  }
}

// Apply coupon code
function applyCoupon() {
  const input = document.getElementById("couponInput");
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    showToast("দয়া করে কুপন কোড লিখুন", "info");
    return;
  }

  const coupon = COUPONS[code];
  if (!coupon) {
    showToast("ভুল বা মেয়াদোত্তীর্ণ কুপন কোড!", "error");
    return;
  }

  const subtotal = STATE.cart.reduce((sum, item) => sum + item.subtotal, 0);
  if (subtotal <= 0) {
    showToast("কার্টে ওষুধ যোগ করুন কুপন প্রয়োগ করতে।", "info");
    return;
  }

  let discount = 0;
  if (coupon.discountPercent) {
    discount = Math.round(subtotal * coupon.discountPercent / 100);
  } else if (coupon.discountFixed) {
    discount = coupon.discountFixed;
  }

  STATE.couponDiscount = discount;
  STATE.activeCouponCode = code;
  updateCartUI();
  showToast(`কুপন কোড ${code} সফলভাবে প্রয়োগ করা হয়েছে! (৳${discount} ছাড়)`, "success");
}

// ================= CHECKOUT & DISTRICT LOGIC =================

// Open Checkout Modal
function openCheckout() {
  if (STATE.cart.length === 0) {
    showToast("আপনার কার্ট খালি! অর্ডার করতে ওষুধ যোগ করুন।", "warning");
    return;
  }
  toggleCartDrawer(false);

  const modal = document.getElementById("checkoutModal");
  if (modal) {
    if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
    modal.classList.remove("hidden");
    renderDivisionDropdown();
    renderDistrictsDropdown();
    renderThanasDropdown();
    updateCheckoutSummary();
    document.body.classList.add("overflow-hidden");
  }
}

function closeCheckout() {
  const modal = document.getElementById("checkoutModal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    if (typeof window.onModalClose === "function") window.onModalClose();
  }
}

// Update Checkout Summary based on District selection
function updateCheckoutSummary() {
  const districtObj = BANGLADESH_DISTRICTS.find(d => d.id === STATE.selectedDistrict) || BANGLADESH_DISTRICTS[0];
  const itemsSubtotal = STATE.cart.reduce((sum, item) => sum + item.subtotal, 0);
  
  // Free delivery offer: Pabna & Ishwardi local orders >= ৳500
  const isPabnaLocal = districtObj.id === "pabna";
  const isFreeDelivery = isPabnaLocal && itemsSubtotal >= 500;
  const deliveryFee = isFreeDelivery ? 0 : districtObj.deliveryFee;

  const couponDiscount = STATE.couponDiscount;
  const grandTotal = Math.max(0, itemsSubtotal - couponDiscount + deliveryFee);

  const checkoutSubtotal = document.getElementById("checkoutSubtotal");
  const checkoutDeliveryFee = document.getElementById("checkoutDeliveryFee");
  const checkoutDeliveryDays = document.getElementById("checkoutDeliveryDays");
  const checkoutDeliveryZoneBadge = document.getElementById("checkoutDeliveryZoneBadge");
  const checkoutGrandTotal = document.getElementById("checkoutGrandTotal");

  if (checkoutDeliveryZoneBadge) {
    if (isPabnaLocal) {
      checkoutDeliveryZoneBadge.className = "text-[11px] font-bold px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200";
      checkoutDeliveryZoneBadge.innerText = "ঈশ্বরদী ও পাবনা এক্সপ্রেস";
    } else {
      checkoutDeliveryZoneBadge.className = "text-[11px] font-bold px-2 py-0.5 rounded-lg bg-teal-100 text-teal-800 border border-teal-200";
      checkoutDeliveryZoneBadge.innerText = `${districtObj.division} বিভাগীয় কুরিয়ার`;
    }
  }

  if (checkoutSubtotal) checkoutSubtotal.innerText = `৳${Math.round(itemsSubtotal)}`;
  if (checkoutDeliveryFee) {
    if (isFreeDelivery) {
      checkoutDeliveryFee.innerHTML = `<span class="text-emerald-600 font-bold">ফ্রি (৳০) <span class="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-mono">৫০০+ অফার</span></span>`;
    } else {
      checkoutDeliveryFee.innerText = `৳${deliveryFee}`;
    }
  }
  if (checkoutDeliveryDays) {
    checkoutDeliveryDays.innerText = `আনুমানিক সময়: ${districtObj.estimatedDays}`;
  }
  if (checkoutGrandTotal) checkoutGrandTotal.innerText = `৳${Math.round(grandTotal)}`;

  // Also update bKash/Nagad amount fields if open
  const onlinePayAmount = document.getElementById("onlinePayAmount");
  if (onlinePayAmount) onlinePayAmount.innerText = `৳${Math.round(grandTotal)}`;
}

// Payment method switcher
function setPaymentMethod(method) {
  STATE.paymentMethod = method;
  const onlineDetails = document.getElementById("onlinePaymentDetails");
  const codBadge = document.getElementById("codBadge");

  if (method === "cod") {
    if (onlineDetails) onlineDetails.classList.add("hidden");
    if (codBadge) codBadge.classList.remove("hidden");
  } else {
    if (onlineDetails) onlineDetails.classList.remove("hidden");
    if (codBadge) codBadge.classList.add("hidden");

    // Update labels for bKash vs Nagad vs Rocket
    const providerName = document.getElementById("selectedProviderName");
    const providerNumber = document.getElementById("selectedProviderNumber");
    if (providerName && providerNumber) {
      if (method === "bkash") {
        providerName.innerText = "বিকাশ ব্যক্তিগত/মার্চেন্ট";
        providerNumber.innerText = "01712-290294 (মো: মোস্তফা কামাল)";
      } else if (method === "nagad") {
        providerName.innerText = "নগদ ব্যক্তিগত/মার্চেন্ট";
        providerNumber.innerText = "01712-290294 (মো: মোস্তফা কামাল)";
      } else if (method === "rocket") {
        providerName.innerText = "রকেট ব্যক্তিগত/মার্চেন্ট";
        providerNumber.innerText = "01712-290294 (মো: মোস্তফা কামাল)";
      }
    }
  }
}

// Prescription File Upload Handler with Strict Whitelist & Canvas Optimization
function handlePrescriptionUpload(e) {
  const file = e.target.files[0];
  const previewContainer = document.getElementById("prescriptionPreview");
  if (!file || !previewContainer) return;

  // 1. File Size Restriction (Max 10MB)
  if (file.size > 10 * 1024 * 1024) {
    showToast("ফাইলের আকার সর্বোচ্চ ১০ মেগাবাইটের মধ্যে হতে হবে।", "warning");
    e.target.value = "";
    return;
  }

  // 2. Strict Whitelist of Safe MIME Types & File Extensions
  const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
  const ALLOWED_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".pdf"];
  const fileNameLower = file.name.toLowerCase();
  const hasValidExt = ALLOWED_EXTS.some(ext => fileNameLower.endsWith(ext));
  const hasValidMime = ALLOWED_MIME.includes(file.type);

  if (!hasValidExt || !hasValidMime) {
    showToast("অনুমতিহীন ফাইল টাইপ! শুধুমাত্র JPG, PNG, WEBP ছবি বা PDF প্রেসক্রিপশন আপলোড করতে পারবেন।", "error");
    e.target.value = "";
    return;
  }

  const isPdf = file.type === "application/pdf" || fileNameLower.endsWith(".pdf");

  const safeFileName = sanitizeInput(file.name);
  const reader = new FileReader();

  if (isPdf) {
    reader.onload = (event) => {
      STATE.currentPrescriptionData = event.target.result;
      STATE.currentPrescriptionName = safeFileName;
      STATE.currentPrescriptionIsPdf = true;

      previewContainer.innerHTML = `
        <div class="relative inline-block mt-2 border border-teal-300 rounded-xl p-2 bg-teal-50/50 shadow-sm text-left">
          <div class="flex items-center gap-2">
            <div class="h-14 w-14 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-xl font-bold border border-red-200">
              PDF
            </div>
            <div class="text-xs">
              <span class="flex items-center gap-1 font-bold text-teal-800"><svg class="w-3.5 h-3.5 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>পিডিএফ প্রেসক্রিপশন সংযুক্ত</span>
              <span class="block text-[11px] text-slate-500 truncate max-w-[180px] font-mono">${escapeHtml(safeFileName)}</span>
              <button type="button" onclick="removePrescriptionUpload()" class="min-h-[44px] inline-flex items-center gap-1 text-xs text-rose-600 hover:underline font-semibold cursor-pointer py-1"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>মুছে ফেলুন</button>
            </div>
          </div>
        </div>
      `;
      showToast("পিডিএফ প্রেসক্রিপশন সফলভাবে সংযুক্ত করা হয়েছে!", "success");
    };
    reader.readAsDataURL(file);
    return;
  }

  STATE.currentPrescriptionIsPdf = false;
  reader.onload = (event) => {
    const img = new Image();
    img.onerror = () => {
      showToast("প্রেসক্রিপশন ছবির ফরম্যাট সমর্থিত নয় বা ছবিটি ক্ষতিগ্রস্ত!", "error");
    };
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;
      const MAX_DIM = 1200;

      if (width > height && width > MAX_DIM) {
        height = Math.round((height * MAX_DIM) / width);
        width = MAX_DIM;
      } else if (height > MAX_DIM) {
        width = Math.round((width * MAX_DIM) / height);
        height = MAX_DIM;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      const optimizedDataUrl = canvas.toDataURL("image/jpeg", 0.75);

      STATE.currentPrescriptionData = optimizedDataUrl;
      STATE.currentPrescriptionName = safeFileName;

      previewContainer.innerHTML = `
        <div class="relative inline-block mt-2 border border-teal-300 rounded-xl p-1.5 bg-teal-50/50 shadow-sm text-left">
          <div class="flex items-center gap-2">
            <img src="${optimizedDataUrl}" class="h-16 w-16 rounded-lg object-cover border border-slate-200" alt="প্রেসক্রিপশন প্রিভিউ" />
            <div class="text-xs">
              <span class="flex items-center gap-1 font-bold text-teal-800"><svg class="w-3.5 h-3.5 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>প্রেসক্রিপশন সংযুক্ত হয়েছে</span>
              <span class="block text-[11px] text-slate-500 truncate max-w-[180px] font-mono">${escapeHtml(safeFileName)}</span>
              <button type="button" onclick="removePrescriptionUpload()" class="min-h-[44px] inline-flex items-center gap-1 text-xs text-rose-600 hover:underline font-semibold cursor-pointer py-1"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>মুছে ফেলুন</button>
            </div>
          </div>
        </div>
      `;
      showToast("প্রেসক্রিপশন সফলভাবে সংযুক্ত করা হয়েছে!", "success");
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

// Remove uploaded prescription
function removePrescriptionUpload() {
  STATE.currentPrescriptionData = null;
  STATE.currentPrescriptionName = null;
  const input = document.getElementById("prescriptionInput");
  if (input) input.value = "";
  const previewContainer = document.getElementById("prescriptionPreview");
  if (previewContainer) previewContainer.innerHTML = "";
  showToast("প্রেসক্রিপশন সরানো হয়েছে।", "info");
}

// Submit Order
function handleCheckoutFormSubmit(e) {
  e.preventDefault();

  const nameInput = document.getElementById("custName");
  const phoneInput = document.getElementById("custPhone");
  const addressInput = document.getElementById("custAddress");
  const notesInput = document.getElementById("custNotes");
  const divisionSelect = document.getElementById("orderDivision");
  const districtSelect = document.getElementById("orderDistrict");
  const thanaSelect = document.getElementById("orderThana");
  const onlineTrxInput = document.getElementById("onlineTrxId");
  const onlineSenderInput = document.getElementById("onlineSenderNumber");

  const name = sanitizeInput(nameInput?.value);
  const phone = sanitizeInput(phoneInput?.value);
  const address = sanitizeInput(addressInput?.value);
  const division = sanitizeInput(divisionSelect?.value);
  const districtId = sanitizeInput(districtSelect?.value);
  const thana = sanitizeInput(thanaSelect?.value);
  const notes = sanitizeInput(notesInput?.value || "");

  if (!name || !phone || !address || !division || !districtId || !thana) {
    showToast("দয়া করে নাম, মোবাইল নম্বর, বিভাগ, জেলা, থানা ও সম্পূর্ণ ঠিকানা পূরণ করুন।", "error");
    return;
  }

  // Validate Bangladeshi 11-digit mobile number with Bengali numerals normalization
  const normalizedPhone = normalizeBengaliNumerals(phone);
  let cleanPhone = normalizedPhone.replace(/[^\d]/g, '');
  if (cleanPhone.startsWith('880')) cleanPhone = cleanPhone.substring(2);
  const bdPhoneRegex = /^01[3-9]\d{8}$/;
  if (!bdPhoneRegex.test(cleanPhone)) {
    showToast("দয়া করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01712290294) যাতে ডেলিভারির সময় যোগাযোগ করা যায়।", "warning");
    phoneInput?.focus();
    return;
  }

  // If online payment, check transaction ID
  let cleanSenderPhone = null;
  if (onlineSenderInput?.value.trim()) {
    const normalizedSender = normalizeBengaliNumerals(onlineSenderInput.value.trim());
    cleanSenderPhone = normalizedSender.replace(/[^\d]/g, '');
    if (cleanSenderPhone.startsWith('880')) cleanSenderPhone = cleanSenderPhone.substring(2);
  }
  const cleanTrxId = onlineTrxInput?.value.trim() ? normalizeBengaliNumerals(onlineTrxInput.value.trim()).toUpperCase() : null;

  if (STATE.paymentMethod !== "cod") {
    if (!cleanTrxId) {
      showToast("অনলাইন পেমেন্টের ক্ষেত্রে ট্রানজেকশন আইডি (TrxID) দেওয়া আবশ্যক।", "warning");
      onlineTrxInput?.focus();
      return;
    }
  }

  const districtObj = BANGLADESH_DISTRICTS.find(d => d.id === districtId);
  const itemsSubtotal = STATE.cart.reduce((sum, item) => sum + item.subtotal, 0);
  
  // Free delivery calculation for Pabna / Ishwardi (>= ৳500)
  const isPabnaLocal = districtObj && districtObj.id === "pabna";
  const isFreeDelivery = isPabnaLocal && itemsSubtotal >= 500;
  const deliveryFee = isFreeDelivery ? 0 : (districtObj ? districtObj.deliveryFee : 30);
  const grandTotal = Math.max(0, itemsSubtotal - STATE.couponDiscount + deliveryFee);

  // Deduct stock from inventory
  STATE.cart.forEach(cartItem => {
    const pIndex = STATE.products.findIndex(p => p.id === cartItem.productId);
    if (pIndex > -1) {
      const piecesToDeduct = cartItem.unit === "strip" 
        ? cartItem.qty * cartItem.piecesPerStrip 
        : cartItem.qty;
      STATE.products[pIndex].stock = Math.max(0, STATE.products[pIndex].stock - piecesToDeduct);
    }
  });
  saveProductsToStorage();

  const formattedArea = districtObj
    ? `${thana}, ${districtObj.name} (${division} বিভাগ)`
    : `${thana}, ${districtId}`;

  // Create order object
  const orderId = "NKDC-" + Math.floor(100000 + Math.random() * 900000);
  const order = {
    id: orderId,
    customerName: name,
    phone: cleanPhone,
    address: address,
    division: division,
    thana: thana,
    district: formattedArea,
    deliveryFee: deliveryFee,
    isFreeDelivery: isFreeDelivery,
    items: [...STATE.cart],
    subtotal: itemsSubtotal,
    couponDiscount: STATE.couponDiscount,
    grandTotal: grandTotal,
    paymentMethod: STATE.paymentMethod,
    onlineTrxId: cleanTrxId,
    onlineSenderNumber: cleanSenderPhone,
    prescriptionData: STATE.currentPrescriptionData || null,
    prescriptionName: STATE.currentPrescriptionName || null,
    notes: notes,
    status: "অর্ডার গ্রহণ করা হয়েছে (Pending)",
    statusCode: "pending",
    createdAt: new Date().toLocaleString("bn-BD")
  };

  STATE.orders.unshift(order);
  saveOrdersToStorage();
  updateAdminOrdersBadge();

  // Cloudflare D1 Cloud Sync (Send order to Shop Owner's Admin Panel)
  if (window.location.protocol !== "file:") {
    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    })
      .then(res => res.json())
      .then(data => {
        if (data && data.ok) console.log("Order synced to Cloudflare D1:", order.id);
      })
      .catch(err => console.warn("Cloudflare D1 order sync warning:", err));
  }

  // Reset prescription upload preview
  STATE.currentPrescriptionData = null;
  STATE.currentPrescriptionName = null;
  const prescriptionInput = document.getElementById("prescriptionInput");
  if (prescriptionInput) prescriptionInput.value = "";
  const previewContainer = document.getElementById("prescriptionPreview");
  if (previewContainer) previewContainer.innerHTML = "";

  // Reset cart
  STATE.cart = [];
  STATE.couponDiscount = 0;
  STATE.activeCouponCode = "";
  saveCartToStorage();
  updateCartUI();
  renderProducts();

  // Close Checkout Modal & Show Confirmation Modal
  closeCheckout();
  showOrderConfirmation(order);
}

// Show Order Confirmation Modal
function showOrderConfirmation(order) {
  const modal = document.getElementById("orderSuccessModal");
  if (!modal) return;

  const orderIdSpan = document.getElementById("confirmOrderId");
  const orderTotalSpan = document.getElementById("confirmOrderTotal");
  const orderAddressSpan = document.getElementById("confirmOrderAddress");
  const orderPaymentSpan = document.getElementById("confirmOrderPayment");
  const waConfirmBtn = document.getElementById("confirmWhatsAppBtn");

  if (orderIdSpan) orderIdSpan.innerText = order.id;
  if (orderTotalSpan) orderTotalSpan.innerText = `৳${Math.round(order.grandTotal)}`;
  if (orderAddressSpan) orderAddressSpan.innerText = `${order.address}, ${order.district}`;
  
  const paymentLabels = {
    cod: "ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে মূল্য দিন)",
    bkash: `বিকাশ অনলাইন পেমেন্ট (TrxID: ${order.onlineTrxId})`,
    nagad: `নগদ অনলাইন পেমেন্ট (TrxID: ${order.onlineTrxId})`,
    rocket: `রকেট অনলাইন পেমেন্ট (TrxID: ${order.onlineTrxId})`
  };
  if (orderPaymentSpan) orderPaymentSpan.innerText = paymentLabels[order.paymentMethod] || order.paymentMethod;

  // WhatsApp quick trigger with prefilled message
  if (waConfirmBtn) {
    const waText = encodeURIComponent(`আসসালামু আলাইকুম, আমি "নিউ কচি ড্রাগস্ সেন্টার" থেকে একটি ওষুধ অর্ডার করেছি।\nঅর্ডার নম্বর: ${order.id}\nমোট টাকা: ৳${order.grandTotal}\nঠিকানা: ${order.address}, ${order.district}\nদয়া করে অর্ডারটি দ্রুত প্রস্তুত ও ডেলিভারি করুন।`);
    waConfirmBtn.onclick = () => {
      window.open(`https://wa.me/8801712290294?text=${waText}`, "_blank");
    };
  }

  if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeOrderConfirmation() {
  const modal = document.getElementById("orderSuccessModal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    if (typeof window.onModalClose === "function") window.onModalClose();
  }
}

// ================= QUICK VIEW MODAL =================

function setQuickViewUnit(productId, unit) {
  if (!STATE.productCardState[productId]) {
    STATE.productCardState[productId] = { unit: "piece", qty: 1 };
  }
  STATE.productCardState[productId].unit = unit;
  openQuickView(productId);
}

function changeQuickViewQty(productId, delta) {
  if (!STATE.productCardState[productId]) {
    STATE.productCardState[productId] = { unit: "piece", qty: 1 };
  }
  const current = STATE.productCardState[productId].qty;
  const next = Math.max(1, current + delta);
  STATE.productCardState[productId].qty = next;
  const qvQty = document.getElementById(`qv-qty-${productId}`);
  if (qvQty) qvQty.innerText = next;
  const cardQty = document.getElementById(`qty-${productId}`);
  if (cardQty) cardQty.innerText = next;
}

function openQuickView(productId) {
  const product = STATE.products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("quickViewModal");
  if (!modal) return;

  const content = document.getElementById("quickViewContent");
  if (content) {
    const cardState = STATE.productCardState[productId] || { unit: "piece", qty: 1 };
    const isStrip = cardState.unit === "strip";
    const hasDiscount = product.discountPercent > 0;
    const pieceFinalPrice = hasDiscount 
      ? Math.round((product.pricePerPiece - (product.pricePerPiece * product.discountPercent / 100)) * 10) / 10 
      : product.pricePerPiece;
    const stripFinalPrice = hasDiscount 
      ? Math.round((product.pricePerStrip - (product.pricePerStrip * product.discountPercent / 100)) * 10) / 10 
      : product.pricePerStrip;

    content.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <!-- Visual & Badges -->
        <div class="${product.imageUrl ? 'bg-white p-0 overflow-hidden' : 'bg-gradient-to-br from-teal-50/50 to-slate-100 p-4 sm:p-6'} rounded-2xl flex flex-col items-center justify-center border border-slate-200/70">
          <div class="w-full h-56 sm:h-64 flex items-center justify-center overflow-hidden rounded-t-2xl">
            ${product.imageUrl 
              ? `<img src="${product.imageUrl}" alt="${escapeHtml(product.brandName)}" loading="eager" decoding="async" referrerpolicy="no-referrer" class="w-full h-full object-cover scale-[1.08]" onerror="this.onerror=null; this.parentElement.innerHTML = getPhotorealisticPack(STATE.products.find(p=>p.id==='${product.id}'));" />` 
              : getPhotorealisticPack(product)}
          </div>
          <div class="${product.imageUrl ? 'px-3 pb-3 pt-2.5' : 'mt-3 sm:mt-4'} flex flex-wrap gap-2 justify-center items-center">
            ${isRxMedicine(product) 
              ? `<span class="rx-badge text-xs px-2.5 py-1" title="ডাক্তারের প্রেসক্রিপশন প্রয়োজন"><span class="rx-badge-symbol text-sm">℞</span> প্রেসক্রিপশন ড্রাগ (Rx)</span>`
              : `<span class="otc-badge text-xs px-2.5 py-1" title="প্রেসক্রিপশন ছাড়া সাধারণ বিক্রয়যোগ্য">ওটিসি ড্রাগস (OTC)</span>`
            }
            <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-100 text-teal-800">
              ${getCategoryBangla(product.category)}
            </span>
            <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-700">
              ${product.form}
            </span>
            ${hasDiscount ? `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500 text-white">${product.discountPercent}% বিশেষ ছাড়</span>` : ""}
          </div>
          <div class="mt-3 text-xs font-mono text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
            ঔষধ প্রশাসন লাইসেন্স: ${product.dgdaReg}
          </div>
        </div>

        <!-- Info & Controls -->
        <div class="flex flex-col justify-between">
          <div>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">${product.brandName}</h2>
            <p class="text-sm font-semibold text-teal-700 mt-0.5">${product.genericName}</p>
            <p class="text-xs text-slate-500 mt-1">প্রস্তুতকারক: <span class="font-medium text-slate-700">${product.manufacturer}</span></p>

            <!-- Indication / ব্যবহারবিধি -->
            <div class="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200/70 text-xs">
              <span class="font-bold text-slate-700 block mb-1">নির্দেশনা ও রোগ নিরাময়:</span>
              <p class="text-slate-600 leading-relaxed">${product.indication}</p>
              <span class="font-bold text-slate-700 block mt-2 mb-0.5">সাধারণ সেবনবিধি:</span>
              <p class="text-slate-500 leading-relaxed">${product.dosage}</p>
            </div>

            <!-- Authenticity Guarantee Badge -->
            <div class="mt-3 p-2.5 bg-emerald-50/80 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clip-rule="evenodd"/></svg>
              <span class="leading-tight"><strong>১০০% আসল ও দীর্ঘ মেয়াদের নিশ্চয়তা:</strong> ডিজিডিএ (DGDA) ও মেডেক্স তালিকাভুক্ত সরকারি লাইসেন্সধারী ডিপো থেকে সংগৃহীত।</span>
            </div>

            <!-- Live Stock Status -->
            <div class="mt-3 p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-xs text-emerald-900">
              <span class="font-medium flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
                বর্তমান দোকান ইনভেন্টরি:
              </span>
              <span class="font-mono font-bold text-sm text-emerald-700">${product.stock} পিস মজুত আছে</span>
            </div>

            <!-- Unit Selection -->
            <div class="mt-3.5">
              <label class="block text-xs font-bold text-slate-700 mb-1.5">ক্রয়ের একক বেছে নিন (Unit Selection):</label>
              <div class="grid grid-cols-2 gap-2">
                <button 
                  type="button"
                  onclick="setQuickViewUnit('${product.id}', 'piece')"
                  aria-label="১ পিস নির্বাচন করুন"
                  class="p-2.5 sm:p-3 rounded-xl border transition text-left cursor-pointer min-h-[48px] ${
                    !isStrip 
                      ? "border-teal-600 bg-teal-50/80 shadow-xs ring-1 ring-teal-500/30" 
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }">
                  <span class="text-xs font-bold ${!isStrip ? 'text-teal-900' : 'text-slate-700'} block">১ পিস</span>
                  <div class="flex items-baseline gap-1 mt-0.5">
                    <span class="text-base sm:text-lg font-bold font-mono ${!isStrip ? 'text-teal-800' : 'text-slate-900'}">৳${pieceFinalPrice}</span>
                    ${hasDiscount ? `<span class="text-xs text-slate-500 line-through font-mono">৳${product.pricePerPiece}</span>` : ""}
                  </div>
                </button>
                <button 
                  type="button"
                  onclick="setQuickViewUnit('${product.id}', 'strip')"
                  aria-label="১ পাতা নির্বাচন করুন"
                  class="p-2.5 sm:p-3 rounded-xl border transition text-left cursor-pointer min-h-[48px] ${
                    isStrip 
                      ? "border-teal-600 bg-teal-50/80 shadow-xs ring-1 ring-teal-500/30" 
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }">
                  <span class="text-xs font-bold ${isStrip ? 'text-teal-900' : 'text-slate-700'} block">১ পাতা (${product.piecesPerStrip}টি)</span>
                  <div class="flex items-baseline gap-1 mt-0.5">
                    <span class="text-base sm:text-lg font-bold font-mono ${isStrip ? 'text-teal-800' : 'text-slate-900'}">৳${stripFinalPrice}</span>
                    ${hasDiscount ? `<span class="text-xs text-slate-500 line-through font-mono">৳${product.pricePerStrip}</span>` : ""}
                  </div>
                </button>
              </div>
            </div>

            <!-- Quantity Stepper -->
            <div class="mt-3 flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span class="text-xs font-bold text-slate-700">পরিমাণ (Quantity):</span>
              <div class="flex items-center border border-slate-300 rounded-xl bg-white overflow-hidden">
                <button 
                  type="button"
                  aria-label="পরিমাণ কমান"
                  onclick="changeQuickViewQty('${product.id}', -1)"
                  class="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer text-base">−</button>
                <span class="w-9 text-center font-bold font-mono text-sm" id="qv-qty-${product.id}">${cardState.qty}</span>
                <button 
                  type="button"
                  aria-label="পরিমাণ বাড়ান"
                  onclick="changeQuickViewQty('${product.id}', 1)"
                  class="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer text-base">+</button>
              </div>
            </div>
          </div>

          <!-- Action buttons inside modal -->
          <div class="mt-4 sm:mt-5 flex items-center gap-2.5">
            <button onclick="addToCart('${product.id}'); closeQuickView();" class="flex-1 min-h-[48px] py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-teal-600/30 transition flex items-center justify-center gap-2 cursor-pointer active:scale-95">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
              <span>কার্টে যোগ করুন</span>
            </button>
            <button onclick="contactWhatsAppProduct('${product.brandName}')" class="min-h-[48px] py-2.5 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-sm transition flex items-center gap-1.5 cursor-pointer active:scale-95" title="হোয়াটসঅ্যাপে এই ওষুধের তথ্য জানতে">
              <span class="flex items-center gap-1.5"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.148.568 4.167 1.558 5.918l-1.654 6.046 6.223-1.632c1.701.928 3.651 1.455 5.727 1.455 6.627 0 12-5.373 12-12 0-6.627-5.373-12-12-12z"/></svg>হোয়াটসঅ্যাপে অনুসন্ধান</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeQuickView() {
  const modal = document.getElementById("quickViewModal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    if (typeof window.onModalClose === "function") window.onModalClose();
  }
}

// ================= ADMIN / PHARMACY OWNER MANAGEMENT & SECURITY =================

const ADMIN_STORAGE_KEY = "nkdc_admin_credentials";
const ADMIN_AUTH_SESSION_KEY = "nkdc_admin_authenticated";
const LOGIN_RATE_LIMIT_KEY = "nkdc_login_security_state";
const LOGIN_MAX_FAILED_ATTEMPTS = 5;
const LOGIN_LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes lockout
const AUTH_SALT = "NKDC_PHARMACY_SALT_2026_SECURE_AUTH";

// Cryptographic Salted SHA-256 Hash via Web Crypto API
async function hashSecretPin(pin) {
  const normalized = normalizeBengaliNumerals(String(pin || "")).trim();
  if (window.crypto && window.crypto.subtle) {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(AUTH_SALT + ":" + normalized);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) {}
  }
  // Deterministic fallback for environments without Web Crypto subtle
  let h = 0x811c9dc5;
  const str = AUTH_SALT + ":" + normalized;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return "fb_" + (h >>> 0).toString(16);
}

function getLoginSecurityState() {
  try {
    const raw = localStorage.getItem(LOGIN_RATE_LIMIT_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { failedAttempts: 0, lockedUntil: 0 };
}

function recordFailedLoginAttempt() {
  const state = getLoginSecurityState();
  state.failedAttempts = (state.failedAttempts || 0) + 1;
  if (state.failedAttempts >= LOGIN_MAX_FAILED_ATTEMPTS) {
    state.lockedUntil = Date.now() + LOGIN_LOCKOUT_DURATION_MS;
  }
  localStorage.setItem(LOGIN_RATE_LIMIT_KEY, JSON.stringify(state));
  return state;
}

function resetLoginSecurityState() {
  localStorage.removeItem(LOGIN_RATE_LIMIT_KEY);
}

function checkLoginLockout() {
  const state = getLoginSecurityState();
  if (state.lockedUntil && Date.now() < state.lockedUntil) {
    const remainingSec = Math.ceil((state.lockedUntil - Date.now()) / 1000);
    return { isLocked: true, remainingSec };
  }
  if (state.lockedUntil && Date.now() >= state.lockedUntil) {
    resetLoginSecurityState();
  }
  return { isLocked: false, remainingSec: 0 };
}

function getAdminCredentials() {
  const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {}
  }
  // Default owner credentials with pre-computed Salted SHA-256 for PIN '1234'
  return {
    username: "admin",
    phone: "01712290294",
    pinHash: "ae7e2f6bf240a35aab57e8a42363c6519de650214e588891ac7826798dacfcf0",
    pin: "1234"
  };
}

function isAdminLoggedIn() {
  const sessionRaw = sessionStorage.getItem(ADMIN_AUTH_SESSION_KEY);
  if (!sessionRaw) return false;
  try {
    const session = JSON.parse(sessionRaw);
    if (!session || !session.auth) return false;
    const now = Date.now();
    const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes auto-inactivity lock
    const MAX_SESSION_MS = 8 * 60 * 60 * 1000; // 8 hours absolute max lifetime
    if (now - session.lastActive > IDLE_TIMEOUT_MS || now - session.loginTime > MAX_SESSION_MS) {
      sessionStorage.removeItem(ADMIN_AUTH_SESSION_KEY);
      return false;
    }
    // Update last activity timestamp to keep active session alive
    session.lastActive = now;
    sessionStorage.setItem(ADMIN_AUTH_SESSION_KEY, JSON.stringify(session));
    return true;
  } catch (e) {
    return sessionRaw === "true";
  }
}

function updateAdminHeaderUI() {
  const slot = document.getElementById("adminPortalHeaderSlot");
  if (!slot) return;

  if (isAdminLoggedIn()) {
    slot.innerHTML = `
      <div class="flex items-center gap-1.5 sm:gap-2 bg-amber-50 border border-amber-300/80 rounded-xl px-2.5 sm:px-3 py-1 shadow-sm">
        <button 
          onclick="openAdminModal()" 
          class="text-xs font-bold text-amber-900 flex items-center gap-1.5 hover:text-amber-700 transition cursor-pointer"
          title="দোকানের স্টক ও অর্ডার ম্যানেজ করুন">
          <svg class="w-3.5 h-3.5 text-teal-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          <span>মালিক কন্ট্রোল প্যানেল</span>
        </button>
        <button 
          onclick="adminLogout()" 
          class="text-[11px] min-h-[32px] bg-rose-600 hover:bg-rose-700 text-white font-bold px-2.5 py-1 rounded-lg transition cursor-pointer"
          title="অ্যাডমিন প্যানেল থেকে লগআউট করুন">
          লগআউট
        </button>
      </div>
    `;
  } else {
    // Hidden from public/visitors: Regular users see nothing in the header
    slot.innerHTML = "";
  }
}

// ================= SECRET ADMIN ACCESS & TRIGGER SYSTEM =================
let secretTapCount = 0;
let secretTapTimer = null;

function checkSecretAdminTrigger() {
  const hash = (window.location.hash || "").toLowerCase();
  const search = (window.location.search || "").toLowerCase();
  const pathname = (window.location.pathname || "").toLowerCase();

  const isHashAdmin = hash === "#admin" || 
                      hash === "#admin12" || 
                      hash === "#admin290294" || 
                      hash.startsWith("#admin") || 
                      hash === "#290294" || 
                      hash === "#12";

  const isSearchAdmin = search.includes("admin") || 
                        search.includes("290294") || 
                        search.includes("admin12") || 
                        search.includes("admin290294");

  const isPathAdmin = pathname.endsWith("/admin") || 
                      pathname.endsWith("/admin12") || 
                      pathname.endsWith("/admin290294") ||
                      pathname === "/admin" ||
                      pathname === "/admin12" ||
                      pathname === "/admin290294";

  if (isHashAdmin || isSearchAdmin || isPathAdmin) {
    // 🛡️ Security: Clean the URL immediately so the secret trigger doesn't leak into browser history or Referer headers!
    if (window.history && window.history.replaceState) {
      try {
        window.history.replaceState({}, document.title, window.location.pathname);
      } catch (_) {}
    }
    setTimeout(() => {
      handleAdminTrigger();
    }, 250);
  }
}

// Secret Tap Gesture for Mobile & Desktop: Tap copyright text 3 times quickly
function handleSecretAdminTap() {
  secretTapCount++;
  clearTimeout(secretTapTimer);

  if (secretTapCount >= 3) {
    secretTapCount = 0;
    handleAdminTrigger();
    if (typeof showToast === "function") {
      showToast("মালিক কন্ট্রোল প্যানেল চালু হচ্ছে...", "info");
    }
    return;
  }

  secretTapTimer = setTimeout(() => {
    secretTapCount = 0;
  }, 1200);
}

// Secret Keyboard Shortcut: Ctrl + Shift + A or Alt + Shift + A
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.altKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
    e.preventDefault();
    handleAdminTrigger();
  }
});

function handleAdminTrigger() {
  if (isAdminLoggedIn()) {
    openAdminModal();
  } else {
    openAdminLoginModal();
  }
}

function openAdminLoginModal() {
  const modal = document.getElementById("adminLoginModal");
  if (!modal) return;
  const errBox = document.getElementById("adminLoginError");
  if (errBox) errBox.classList.add("hidden");
  const form = document.getElementById("adminLoginForm");
  if (form) form.reset();

  // Check brute force lockout
  const lockout = checkLoginLockout();
  if (lockout.isLocked) {
    if (errBox) {
      errBox.classList.remove("hidden");
      const errText = document.getElementById("adminLoginErrorText");
      if (errText) {
        errText.innerText = `অতিরিক্ত ভুল চেষ্টার কারণে লগইন সাময়িকভাবে লক রয়েছে। আর ${lockout.remainingSec} সেকেন্ড পর চেষ্টা করুন।`;
      }
    }
  }

  const creds = getAdminCredentials();
  const userInput = document.getElementById("adminUsernameInput");
  const passInput = document.getElementById("adminPasswordInput");

  if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  setTimeout(() => {
    userInput?.focus();
  }, 100);
}

function closeAdminLoginModal() {
  const modal = document.getElementById("adminLoginModal");
  if (!modal) return;
  modal.classList.add("hidden");
  if (!document.getElementById("adminModal") || document.getElementById("adminModal").classList.contains("hidden")) {
    document.body.classList.remove("overflow-hidden");
  }
  if (typeof window.onModalClose === "function") window.onModalClose();
  if (window.location.hash.toLowerCase().includes("admin") || window.location.hash === "#290294" || window.location.hash === "#12") {
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (_) {}
  }
}

function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isPass = input.type === "password";
  input.type = isPass ? "text" : "password";
  const btn = btnEl || (typeof event !== 'undefined' ? event.currentTarget : null);
  if (btn) {
    btn.innerHTML = isPass 
      ? `<svg class="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>`
      : `<svg class="w-4 h-4 text-slate-400 hover:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`;
  }
}

async function handleAdminLoginSubmit(e) {
  e.preventDefault();
  const errBox = document.getElementById("adminLoginError");
  const errText = document.getElementById("adminLoginErrorText");

  // 1. Check Rate Limiting / Lockout Status
  const lockout = checkLoginLockout();
  if (lockout.isLocked) {
    if (errBox && errText) {
      errBox.classList.remove("hidden");
      errText.innerText = `অতিরিক্ত ভুল চেষ্টার কারণে লগইন লক রয়েছে। দয়া করে ${lockout.remainingSec} সেকেন্ড পর আবার চেষ্টা করুন।`;
    }
    showToast(`লগইন সাময়িকভাবে লক রয়েছে (${lockout.remainingSec}s বাকি)`, "warning");
    return;
  }

  const rawUsername = document.getElementById("adminUsernameInput")?.value.trim() || "";
  const usernameInput = normalizeBengaliNumerals(rawUsername).toLowerCase();
  const rawPassword = document.getElementById("adminPasswordInput")?.value.trim() || "";
  const passwordInput = normalizeBengaliNumerals(rawPassword);

  const creds = getAdminCredentials();
  const cleanPhone = creds.phone.replace(/[^0-9]/g, "");
  const inputCleanPhone = usernameInput.replace(/[^0-9]/g, "");

  const isUsernameMatch = usernameInput === creds.username.toLowerCase() || 
                          (inputCleanPhone.length >= 10 && inputCleanPhone === cleanPhone);

  // Compute cryptographic hash of entered PIN
  const enteredHash = await hashSecretPin(passwordInput);
  const isPasswordMatch = (creds.pinHash && enteredHash === creds.pinHash) || 
                          (creds.pin && passwordInput === creds.pin);

  if (isUsernameMatch && isPasswordMatch) {
    // If legacy plain PIN was present, automatically migrate to secure hash
    if (creds.pin) {
      creds.pinHash = enteredHash;
      delete creds.pin;
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(creds));
    }

    // Reset rate-limiting state on success
    resetLoginSecurityState();

    // Create secure time-bounded session
    const sessionData = {
      auth: true,
      loginTime: Date.now(),
      lastActive: Date.now(),
      role: "owner"
    };
    sessionStorage.setItem(ADMIN_AUTH_SESSION_KEY, JSON.stringify(sessionData));

    closeAdminLoginModal();
    updateAdminHeaderUI();
    openAdminModal();
    showToast("স্বাগতম মো: মোস্তফা কামাল! দোকান কন্ট্রোল সফলভাবে আনলক হয়েছে।", "success");
  } else {
    // Record failed attempt and enforce brute-force mitigation
    const failureState = recordFailedLoginAttempt();
    const remainingAttempts = Math.max(0, LOGIN_MAX_FAILED_ATTEMPTS - failureState.failedAttempts);

    if (errBox && errText) {
      errBox.classList.remove("hidden");
      if (failureState.failedAttempts >= LOGIN_MAX_FAILED_ATTEMPTS) {
        errText.innerText = "অতিরিক্ত ভুল পিন দেওয়ায় অ্যাডমিন লগইন ৫ মিনিটের জন্য লক করা হয়েছে!";
      } else {
        errText.innerText = `ভুল ইউজার আইডি বা পিন! আর ${remainingAttempts} বার চেষ্টা করা যাবে।`;
      }
    }
    showToast("ভুল তথ্য! শুধুমাত্র ফার্মেসি মালিক প্রবেশ করতে পারবেন।", "error");
  }
}

function adminLogout() {
  sessionStorage.removeItem(ADMIN_AUTH_SESSION_KEY);
  closeAdminModal();
  updateAdminHeaderUI();
  showToast("অ্যাডমিন প্যানেল থেকে সফলভাবে লগআউট হয়েছেন। এখন সাধারণ ভিজিটর ভিউ সক্রিয়।", "info");
}

async function handleAdminPasswordChange(e) {
  e.preventDefault();
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! দয়া করে লগইন করুন।", "error");
    return;
  }

  const currentPass = normalizeBengaliNumerals(document.getElementById("currentAdminPass")?.value.trim() || "");
  const newPass = normalizeBengaliNumerals(document.getElementById("newAdminPass")?.value.trim() || "");
  const confirmPass = normalizeBengaliNumerals(document.getElementById("confirmAdminPass")?.value.trim() || "");

  const creds = getAdminCredentials();
  const currentHash = await hashSecretPin(currentPass);
  const isCurrentMatch = (creds.pinHash && currentHash === creds.pinHash) || 
                         (creds.pin && currentPass === creds.pin);

  if (!isCurrentMatch) {
    showToast("বর্তমান পাসওয়ার্ডটি সঠিক নয়!", "error");
    return;
  }

  if (newPass.length < 4) {
    showToast("নতুন পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে!", "warning");
    return;
  }

  if (newPass !== confirmPass) {
    showToast("নতুন পাসওয়ার্ড ও নিশ্চিতকরণ পাসওয়ার্ড মেলেনি!", "error");
    return;
  }

  // Hash new password securely with salt
  creds.pinHash = await hashSecretPin(newPass);
  delete creds.pin; // Erase any plain text PIN
  localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(creds));

  showToast("অ্যাডমিন পাসওয়ার্ড ক্রিপ্টোগ্রাফিক্যালি এনক্রিপ্ট হয়ে সফলভাবে পরিবর্তিত হয়েছে!", "success");
  document.getElementById("currentAdminPass").value = "";
  document.getElementById("newAdminPass").value = "";
  document.getElementById("confirmAdminPass").value = "";
}

function openAdminModal() {
  if (!isAdminLoggedIn()) {
    openAdminLoginModal();
    return;
  }
  const modal = document.getElementById("adminModal");
  if (modal) {
    updateAdminOrdersBadge();
    renderAdminProductsTable();
    renderAdminOrdersTable();
    updateFirebaseUIStatus();
    switchAdminTab("inventory");
    if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }
}

function closeAdminModal() {
  const modal = document.getElementById("adminModal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    if (typeof window.onModalClose === "function") window.onModalClose();
    if (window.location.hash.toLowerCase().includes("admin") || window.location.hash === "#290294" || window.location.hash === "#12") {
      try {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch (_) {}
    }
  }
}

// Update live badge counter on Admin Tab 1 (Inventory)
function updateAdminInventoryBadge() {
  const badge = document.getElementById("adminInventoryBadgeCount");
  if (!badge) return;
  const total = STATE.products ? STATE.products.length : 0;
  badge.innerText = `${total.toLocaleString("bn-BD")}টি ওষুধ`;
}

// Update live badge counter on Admin Tab 2
function updateAdminOrdersBadge() {
  const badge = document.getElementById("adminOrdersBadgeCount");
  if (!badge) return;

  const totalOrders = STATE.orders ? STATE.orders.length : 0;
  badge.innerText = `${totalOrders}টি অর্ডার`;
  if (totalOrders > 0) {
    badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white shadow-xs";
  } else {
    badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700";
  }
}

// Switch between Admin Tabs (Inventory vs Orders vs Security)
function switchAdminTab(tabName) {
  const invTab = document.getElementById("adminInventoryTab");
  const ordersTab = document.getElementById("adminOrdersTab");
  const secTab = document.getElementById("adminSecurityTab");
  const invBtn = document.getElementById("adminInvBtn");
  const ordersBtn = document.getElementById("adminOrdersBtn");
  const secBtn = document.getElementById("adminSecurityBtn");

  invTab?.classList.add("hidden");
  ordersTab?.classList.add("hidden");
  secTab?.classList.add("hidden");

  const baseCardClass = "admin-tab-card flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-3 p-1.5 sm:p-3.5 rounded-xl sm:rounded-2xl border-2 transition-all text-center sm:text-left shadow-sm";
  const inactiveCardClass = `${baseCardClass} bg-white hover:bg-slate-50 text-slate-800 border-slate-200`;
  const activeCardClass = `${baseCardClass} bg-teal-700 text-white border-teal-700 shadow-xs`;

  if (invBtn) {
    invBtn.className = tabName === "inventory" ? activeCardClass : inactiveCardClass;
    const h4 = invBtn.querySelector("h4");
    const p = invBtn.querySelector("p");
    if (h4) h4.className = `font-bold text-[11px] sm:text-sm tracking-tight leading-tight mt-0.5 truncate ${tabName === 'inventory' ? 'text-white' : 'text-slate-900'}`;
    if (p) p.className = `text-[11px] truncate mt-0.5 hidden sm:block ${tabName === 'inventory' ? 'text-teal-100' : 'text-slate-500'}`;
  }

  if (ordersBtn) {
    ordersBtn.className = tabName === "orders" ? activeCardClass : inactiveCardClass;
    const h4 = ordersBtn.querySelector("h4");
    const p = ordersBtn.querySelector("p");
    if (h4) h4.className = `font-bold text-[11px] sm:text-sm tracking-tight leading-tight mt-0.5 truncate ${tabName === 'orders' ? 'text-white' : 'text-slate-900'}`;
    if (p) p.className = `text-[11px] truncate mt-0.5 hidden sm:block ${tabName === 'orders' ? 'text-teal-100' : 'text-slate-500'}`;
  }

  if (secBtn) {
    secBtn.className = tabName === "security" ? activeCardClass : inactiveCardClass;
    const h4 = secBtn.querySelector("h4");
    const p = secBtn.querySelector("p");
    if (h4) h4.className = `font-bold text-[11px] sm:text-sm tracking-tight leading-tight mt-0.5 truncate ${tabName === 'security' ? 'text-white' : 'text-slate-900'}`;
    if (p) p.className = `text-[11px] truncate mt-0.5 hidden sm:block ${tabName === 'security' ? 'text-teal-100' : 'text-slate-500'}`;
  }

  if (tabName === "inventory") {
    invTab?.classList.remove("hidden");
    updateAdminInventoryBadge();
    renderAdminProductsTable();
  } else if (tabName === "orders") {
    ordersTab?.classList.remove("hidden");
    renderAdminOrdersTable();
  } else if (tabName === "security") {
    secTab?.classList.remove("hidden");
  }
}

// ================= ADMIN INVENTORY MANAGEMENT & PRODUCT EDIT =================

STATE.adminProductSearch = "";
STATE.adminProductCategory = "all";
STATE.adminProductPage = 1;
STATE.adminProductPerPage = 20;

function handleAdminProductSearch(query) {
  STATE.adminProductSearch = (query || "").trim().toLowerCase();
  STATE.adminProductPage = 1;
  renderAdminProductsTable();
}

function handleAdminProductCategoryFilter(cat) {
  STATE.adminProductCategory = cat || "all";
  STATE.adminProductPage = 1;
  renderAdminProductsTable();
}

function changeAdminProductPage(page) {
  STATE.adminProductPage = page;
  renderAdminProductsTable();
}

// Render Admin Inventory Table with Pagination & Instant Search (Dual Responsive: Mobile Cards & Desktop Table)
function renderAdminProductsTable() {
  const tbody = document.getElementById("adminProductTableBody");
  const mobileContainer = document.getElementById("adminProductMobileCards");
  const countBadge = document.getElementById("adminProductCountBadge");
  const paginationContainer = document.getElementById("adminProductPagination");
  if (!tbody && !mobileContainer) return;

  // Filter products
  let filtered = STATE.products.filter(p => {
    const matchesSearch = !STATE.adminProductSearch || 
      p.brandName.toLowerCase().includes(STATE.adminProductSearch) ||
      p.genericName.toLowerCase().includes(STATE.adminProductSearch) ||
      p.manufacturer.toLowerCase().includes(STATE.adminProductSearch);

    const matchesCat = STATE.adminProductCategory === "all" || p.category === STATE.adminProductCategory;

    return matchesSearch && matchesCat;
  });

  const totalFiltered = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / STATE.adminProductPerPage));
  if (STATE.adminProductPage > totalPages) STATE.adminProductPage = totalPages;

  const startIdx = (STATE.adminProductPage - 1) * STATE.adminProductPerPage;
  const endIdx = startIdx + STATE.adminProductPerPage;
  const pageProducts = filtered.slice(startIdx, endIdx);

  if (countBadge) {
    countBadge.innerText = `মোট: ${STATE.products.length}টি | ফিল্টারকৃত: ${totalFiltered}টি`;
  }

  // 1. Render Mobile Cards View (< 640px)
  if (mobileContainer) {
    if (pageProducts.length === 0) {
      mobileContainer.innerHTML = `
        <div class="p-8 text-center text-slate-400 bg-white rounded-2xl border border-dashed border-slate-200">
          <div class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-2">
            <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <div class="font-bold text-xs text-slate-700">কোনো ওষুধ খুঁজে পাওয়া যায়নি</div>
          <div class="text-[11px] mt-1 text-slate-600">অনুসন্ধান বা ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।</div>
        </div>
      `;
    } else {
      mobileContainer.innerHTML = pageProducts.map(product => {
        return `
          <div class="admin-mobile-card bg-white rounded-2xl p-3.5 border border-slate-200 shadow-2xs space-y-2.5">
            <!-- Header: Icon/Image + Name + Category -->
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-start gap-2.5 min-w-0">
                ${product.imageUrl && sanitizeUrl(product.imageUrl) ? `
                  <img src="${sanitizeUrl(product.imageUrl)}" class="w-10 h-10 object-cover rounded-xl border border-slate-200 flex-shrink-0 mt-0.5" onerror="this.style.display='none'" />
                ` : `
                  <div class="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 border border-teal-200/80 flex items-center justify-center font-bold flex-shrink-0 mt-0.5"><svg class="w-5 h-5 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg></div>
                `}
                <div class="min-w-0">
                  <h5 class="text-sm font-bold text-slate-900 leading-tight">${escapeHtml(product.brandName)}</h5>
                  <div class="text-[11px] text-slate-500 truncate">${escapeHtml(product.genericName)}</div>
                  <div class="text-[10px] text-teal-700 font-bold mt-0.5">${escapeHtml(product.manufacturer)}</div>
                </div>
              </div>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex-shrink-0">
                ${getCategoryBangla(product.category)}
              </span>
            </div>

            <!-- Price Info -->
            <div class="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
              <div>
                <span class="text-[10px] text-slate-600 block font-medium">১ পিসের মূল্য:</span>
                <span class="font-bold text-teal-800 font-mono text-sm">৳${product.pricePerPiece}</span>
              </div>
              <div>
                <span class="text-[10px] text-slate-600 block font-medium">১ পাতার মূল্য (${product.piecesPerStrip}টি):</span>
                <span class="font-bold text-slate-800 font-mono text-sm">৳${product.pricePerStrip}</span>
              </div>
            </div>

            <!-- Stock & Discount Controls (Touch Optimized for thumbs) -->
            <div class="grid grid-cols-1 xs:grid-cols-2 gap-2 pt-1 border-t border-slate-100">
              <!-- Stock Control -->
              <div class="bg-teal-50/60 p-2 rounded-xl border border-teal-200/60">
                <div class="text-[10px] font-bold text-teal-900 mb-1 flex items-center justify-between">
                  <span class="flex items-center gap-1"><svg class="w-3.5 h-3.5 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>দোকান স্টক (পিস):</span>
                  <span class="text-teal-700 font-mono font-bold">${product.stock}</span>
                </div>
                <div class="flex items-center gap-1">
                  <button type="button" onclick="changeAdminStockQty('${product.id}', -10)" class="w-11 h-11 min-h-[44px] rounded-lg bg-white border border-teal-200 text-teal-800 font-bold active:scale-90 transition flex items-center justify-center text-xs shadow-2xs cursor-pointer" aria-label="১০ কমান">-10</button>
                  <input 
                    type="text" 
                    inputmode="numeric"
                    id="admin-stock-mob-${product.id}"
                    value="${product.stock}" 
                    class="admin-touch-input flex-1 min-w-0 h-11 min-h-[44px] px-1.5 border border-teal-300 rounded-lg text-center font-bold font-mono text-xs bg-white focus:border-teal-600 outline-none" 
                  />
                  <button type="button" onclick="changeAdminStockQty('${product.id}', 10)" class="w-11 h-11 min-h-[44px] rounded-lg bg-white border border-teal-200 text-teal-800 font-bold active:scale-90 transition flex items-center justify-center text-xs shadow-2xs cursor-pointer" aria-label="১০ বাড়ান">+10</button>
                  <button 
                    onclick="saveAdminStock('${product.id}', true)"
                    class="px-3 h-11 min-h-[44px] bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold transition shadow-2xs flex items-center justify-center cursor-pointer">
                    সেভ
                  </button>
                </div>
              </div>

              <!-- Discount Control -->
              <div class="bg-amber-50/60 p-2 rounded-xl border border-amber-200/60">
                <div class="text-[10px] font-bold text-amber-900 mb-1 flex items-center justify-between">
                  <span class="flex items-center gap-1"><svg class="w-3.5 h-3.5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>ডিসকাউন্ট %:</span>
                  <span class="text-amber-700 font-mono font-bold">${product.discountPercent || 0}%</span>
                </div>
                <div class="flex items-center gap-1">
                  <input 
                    type="text" 
                    inputmode="numeric"
                    id="admin-discount-mob-${product.id}"
                    value="${product.discountPercent || 0}" 
                    class="admin-touch-input flex-1 min-w-0 h-11 min-h-[44px] px-2 border border-amber-300 rounded-lg text-center font-bold font-mono text-xs bg-white focus:border-amber-600 outline-none" 
                  />
                  <span class="text-amber-800 font-bold text-xs">%</span>
                  <button 
                    onclick="saveAdminDiscount('${product.id}', true)"
                    class="px-3 h-11 min-h-[44px] bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition shadow-2xs flex items-center justify-center cursor-pointer">
                    সেভ
                  </button>
                </div>
              </div>
            </div>

            <!-- Action Buttons: Edit Full Details & Delete -->
            <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100">
              <button 
                onclick="openEditProductModal('${product.id}')"
                class="w-full min-h-[44px] py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-2xs transition flex items-center justify-center gap-1 cursor-pointer">
                <span class="flex items-center gap-1.5"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>পূর্ণাঙ্গ সম্পাদনা</span>
              </button>
              <button 
                onclick="deleteAdminProduct('${product.id}')"
                class="w-full min-h-[44px] py-2.5 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white rounded-xl text-xs font-bold border border-rose-200 hover:border-rose-600 shadow-2xs transition flex items-center justify-center gap-1 cursor-pointer">
                <span class="flex items-center gap-1.5"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>মুছুন</span>
              </button>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  // 2. Render Desktop / Tablet Table View (>= 640px)
  if (tbody) {
    if (pageProducts.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="p-8 text-center text-slate-600">
            <div class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-2">
              <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
            <div>কোনো ওষুধ খুঁজে পাওয়া যায়নি। অনুসন্ধান পরিবর্তন করে পুনরায় চেষ্টা করুন।</div>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = pageProducts.map(product => {
        return `
          <tr class="border-b border-slate-100 hover:bg-slate-50/80 text-xs transition">
            <td class="p-3 font-semibold text-slate-800">
              <div class="flex items-center gap-2">
                ${product.imageUrl && sanitizeUrl(product.imageUrl) ? `<img src="${sanitizeUrl(product.imageUrl)}" class="w-8 h-8 object-cover rounded border border-slate-200 flex-shrink-0" onerror="this.style.display='none'" />` : ''}
                <div>
                  <div class="text-slate-900 font-bold">${escapeHtml(product.brandName)}</div>
                  <div class="text-[11px] text-slate-600 font-normal">${escapeHtml(product.genericName)} | <span class="text-teal-700 font-medium">${escapeHtml(product.manufacturer)}</span></div>
                </div>
              </div>
            </td>
            <td class="p-3 text-slate-600">
              <div>${getCategoryBangla(product.category)}</div>
              <div class="text-[10px] text-teal-700 font-mono mt-0.5">${product.form || 'Tablet'} (${product.piecesPerStrip} pcs/পাতা)</div>
            </td>
            <td class="p-3 font-mono">
              <div class="text-slate-800 font-bold">৳${product.pricePerPiece} / পিস</div>
              <div class="text-[11px] text-slate-600">৳${product.pricePerStrip} / পাতা (${product.piecesPerStrip}টি)</div>
            </td>
            <td class="p-3">
              <div class="flex items-center gap-1.5">
                <input 
                  type="text" 
                  inputmode="numeric"
                  id="admin-stock-${product.id}"
                  value="${product.stock}" 
                  class="w-20 px-2 py-1.5 border border-slate-200 rounded text-center font-bold font-mono focus:border-teal-500 outline-none min-h-[36px]" 
                />
                <button 
                  onclick="saveAdminStock('${product.id}')"
                  class="px-2.5 py-1.5 min-h-[36px] bg-teal-600 hover:bg-teal-700 text-white rounded text-xs font-bold transition shadow-2xs cursor-pointer">
                  সেভ
                </button>
              </div>
            </td>
            <td class="p-3">
              <div class="flex items-center gap-1.5">
                <input 
                  type="text" 
                  inputmode="numeric"
                  id="admin-discount-${product.id}"
                  value="${product.discountPercent || 0}" 
                  class="w-16 px-2 py-1.5 border border-slate-200 rounded text-center font-bold font-mono focus:border-teal-500 outline-none min-h-[36px]" 
                />
                <span class="text-slate-500 font-bold">%</span>
                <button 
                  onclick="saveAdminDiscount('${product.id}')"
                  class="px-2.5 py-1.5 min-h-[36px] bg-teal-600 hover:bg-teal-700 text-white rounded text-xs font-bold transition shadow-2xs cursor-pointer">
                  সেভ
                </button>
              </div>
            </td>
            <td class="p-3 text-center">
              <div class="flex items-center justify-center gap-1.5">
                <button 
                  onclick="openEditProductModal('${product.id}')"
                  class="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[11px] font-bold shadow-xs transition flex items-center gap-1 cursor-pointer"
                  title="ওষুধের নাম, দাম, পাতার সাইজ ও ক্যাটাগরি এডিট করুন">
                  <span class="flex items-center gap-1"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>এডিট</span>
                </button>
                <button 
                  onclick="deleteAdminProduct('${product.id}')"
                  class="px-2 py-1 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white rounded-lg text-[11px] font-bold border border-rose-200 transition cursor-pointer"
                  title="ওষুধটি তালিকা থেকে মুছুন">
                  <span>মুছুন</span>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  // 3. Render pagination (Responsive for mobile & desktop)
  if (paginationContainer) {
    paginationContainer.innerHTML = `
      <div class="text-[11px] text-slate-500 w-full sm:w-auto text-center sm:text-left">
        প্রদর্শিত হচ্ছে: <strong class="font-mono text-slate-700">${totalFiltered === 0 ? 0 : startIdx + 1} - ${Math.min(endIdx, totalFiltered)}</strong> (মোট: ${totalFiltered}টি)
      </div>
      <div class="flex items-center justify-center sm:justify-end gap-1.5 w-full sm:w-auto flex-wrap">
        <button 
          onclick="changeAdminProductPage(1)"
          ${STATE.adminProductPage <= 1 ? 'disabled class="min-h-[44px] px-2.5 py-2.5 rounded-xl bg-slate-100 text-slate-400 cursor-not-allowed text-xs font-bold"' : 'class="min-h-[44px] px-2.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"'}
          title="প্রথম পৃষ্ঠা">
          ««
        </button>
        <button 
          onclick="changeAdminProductPage(${STATE.adminProductPage - 1})"
          ${STATE.adminProductPage <= 1 ? 'disabled class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-100 text-slate-400 cursor-not-allowed text-xs font-bold"' : 'class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"'}>
          « পূর্ববর্তী
        </button>
        <span class="min-h-[44px] inline-flex items-center px-3.5 py-2.5 font-mono text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl">
          ${STATE.adminProductPage} / ${totalPages}
        </span>
        <button 
          onclick="changeAdminProductPage(${STATE.adminProductPage + 1})"
          ${STATE.adminProductPage >= totalPages ? 'disabled class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-100 text-slate-400 cursor-not-allowed text-xs font-bold"' : 'class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"'}>
          পরবর্তী »
        </button>
        <button 
          onclick="changeAdminProductPage(${totalPages})"
          ${STATE.adminProductPage >= totalPages ? 'disabled class="min-h-[44px] px-2.5 py-2.5 rounded-xl bg-slate-100 text-slate-400 cursor-not-allowed text-xs font-bold"' : 'class="min-h-[44px] px-2.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"'}
          title="শেষ পৃষ্ঠা">
          »»
        </button>
      </div>
    `;
  }
}

// Open Edit Product Modal
function openEditProductModal(productId) {
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }

  const product = STATE.products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("adminEditProductModal");
  if (!modal) return;

  // Populate fields
  document.getElementById("editProductId").value = product.id;
  document.getElementById("editBrandName").value = product.brandName || "";
  document.getElementById("editGenericName").value = product.genericName || "";
  document.getElementById("editManufacturer").value = product.manufacturer || "";
  document.getElementById("editCategory").value = product.category || "pain";
  document.getElementById("editForm").value = product.form || "Tablet";
  document.getElementById("editPiecesPerStrip").value = product.piecesPerStrip || 10;
  document.getElementById("editPricePerPiece").value = product.pricePerPiece || 0;
  document.getElementById("editPricePerStrip").value = product.pricePerStrip || (product.pricePerPiece * (product.piecesPerStrip || 10));
  document.getElementById("editStock").value = product.stock || 0;
  document.getElementById("editDiscountPercent").value = product.discountPercent || 0;
  document.getElementById("editIndication").value = product.indication || "";
  document.getElementById("editImageUrl").value = product.imageUrl || "";

  if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeEditProductModal() {
  const modal = document.getElementById("adminEditProductModal");
  if (modal) modal.classList.add("hidden");
  if (!document.getElementById("adminModal") || document.getElementById("adminModal").classList.contains("hidden")) {
    document.body.classList.remove("overflow-hidden");
  }
  if (typeof window.onModalClose === "function") window.onModalClose();
}

// Auto-calculate strip price when piece price or strip size changes in edit modal
function calculateEditStripPrice() {
  const piecePrice = parseFloat(normalizeBengaliNumerals(document.getElementById("editPricePerPiece")?.value || "")) || 0;
  const pieces = parseInt(normalizeBengaliNumerals(document.getElementById("editPiecesPerStrip")?.value || ""), 10) || 10;
  const stripInput = document.getElementById("editPricePerStrip");
  if (stripInput && piecePrice > 0 && pieces > 0) {
    stripInput.value = Math.round(piecePrice * pieces * 10) / 10;
  }
}

/**
 * Syncs a product creation, update, or deletion with Cloudflare D1.
 */
function syncProductToD1(productId, productObj, isDeleted = false) {
  if (window.location.protocol === "file:") return;
  const payload = isDeleted ? { id: productId, isDeleted: true } : { id: productId, product: productObj };
  fetch("/api/products", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
    .then(res => res.json())
    .then(data => {
      if (data && data.ok) console.log("Cloudflare D1 synced product:", productId, isDeleted ? "(deleted)" : "(saved)");
    })
    .catch(err => console.warn("Cloudflare D1 product sync warn:", err));
}

// Save edited product
function handleSaveProductEdit(e) {
  e.preventDefault();
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }

  const productId = document.getElementById("editProductId")?.value;
  const pIndex = STATE.products.findIndex(p => p.id === productId);
  if (pIndex === -1) {
    showToast("ওষুধটি খুঁজে পাওয়া যায়নি!", "error");
    return;
  }

  const brandName = sanitizeInput(document.getElementById("editBrandName").value);
  const genericName = sanitizeInput(document.getElementById("editGenericName").value);
  const manufacturer = sanitizeInput(document.getElementById("editManufacturer").value);
  const category = document.getElementById("editCategory").value;
  const form = sanitizeInput(document.getElementById("editForm").value) || "Tablet";
  const piecesPerStrip = parseInt(normalizeBengaliNumerals(document.getElementById("editPiecesPerStrip")?.value || ""), 10) || 10;
  const pricePerPiece = parseFloat(normalizeBengaliNumerals(document.getElementById("editPricePerPiece")?.value || "")) || 1;
  const pricePerStrip = parseFloat(normalizeBengaliNumerals(document.getElementById("editPricePerStrip")?.value || "")) || (pricePerPiece * piecesPerStrip);
  const rawStock = document.getElementById("editStock")?.value;
  const parsedStock = parseInt(normalizeBengaliNumerals(rawStock || ""), 10);
  const stock = isNaN(parsedStock) ? 0 : parsedStock;
  const discountPercent = parseInt(normalizeBengaliNumerals(document.getElementById("editDiscountPercent")?.value || ""), 10) || 0;
  const indication = sanitizeInput(document.getElementById("editIndication").value) || "ডাক্তারের পরামর্শ অনুযায়ী সেব্য।";
  const rawImageUrl = document.getElementById("editImageUrl").value.trim() || null;
  const imageUrl = rawImageUrl ? sanitizeUrl(rawImageUrl) : null;

  // Update object
  STATE.products[pIndex].brandName = brandName;
  STATE.products[pIndex].genericName = genericName;
  STATE.products[pIndex].manufacturer = manufacturer;
  STATE.products[pIndex].companyBadge = manufacturer.toUpperCase();
  STATE.products[pIndex].category = category;
  STATE.products[pIndex].form = form;
  STATE.products[pIndex].piecesPerStrip = piecesPerStrip;
  STATE.products[pIndex].pricePerPiece = pricePerPiece;
  STATE.products[pIndex].pricePerStrip = pricePerStrip;
  STATE.products[pIndex].stock = stock;
  STATE.products[pIndex].discountPercent = discountPercent;
  STATE.products[pIndex].indication = indication;
  STATE.products[pIndex].imageUrl = imageUrl;
  STATE.products[pIndex].inStock = stock > 0;

  // Persist locally
  saveProductsToStorage();

  // Cloudflare D1 Sync for Product Customization
  syncProductToD1(productId, STATE.products[pIndex], false);

  // Re-render
  renderCategories();
  renderCompanies();
  renderProducts();
  renderAdminProductsTable();

  closeEditProductModal();
  showToast(`"${brandName}" এর সকল তথ্য, দাম ও পাতার সাইজ সফলভাবে আপডেট করা হয়েছে!`, "success");
}

// Update single product stock from admin (Works on Desktop Table & Mobile Cards)
function saveAdminStock(productId, isMobile = false) {
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }
  const input = isMobile
    ? (document.getElementById(`admin-stock-mob-${productId}`) || document.getElementById(`admin-stock-${productId}`))
    : (document.getElementById(`admin-stock-${productId}`) || document.getElementById(`admin-stock-mob-${productId}`));
  if (!input) return;

  const newStock = parseInt(normalizeBengaliNumerals(input.value.trim()), 10);
  if (isNaN(newStock) || newStock < 0) {
    showToast("সঠিক স্টক সংখ্যা লিখুন!", "error");
    return;
  }

  const p = STATE.products.find(item => item.id === productId);
  if (p) {
    p.stock = newStock;
    p.inStock = newStock > 0;
    const otherInput = isMobile
      ? document.getElementById(`admin-stock-${productId}`)
      : document.getElementById(`admin-stock-mob-${productId}`);
    if (otherInput) otherInput.value = newStock;
    saveProductsToStorage();
    syncProductToD1(productId, p, false);
    renderProducts();
    showToast(`"${p.brandName}" এর স্টক আপডেট হয়েছে: ${newStock} পিস`, "success");
  }
}

// Update single product discount % from admin (Works on Desktop Table & Mobile Cards)
function saveAdminDiscount(productId, isMobile = false) {
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }
  const input = isMobile
    ? (document.getElementById(`admin-discount-mob-${productId}`) || document.getElementById(`admin-discount-${productId}`))
    : (document.getElementById(`admin-discount-${productId}`) || document.getElementById(`admin-discount-mob-${productId}`));
  if (!input) return;

  const newDiscount = parseInt(normalizeBengaliNumerals(input.value.trim()), 10);
  if (isNaN(newDiscount) || newDiscount < 0 || newDiscount > 99) {
    showToast("ডিসকাউন্ট ০ থেকে ৯৯ শতাংশের মধ্যে হতে হবে!", "error");
    return;
  }

  const p = STATE.products.find(item => item.id === productId);
  if (p) {
    p.discountPercent = newDiscount;
    const otherInput = isMobile
      ? document.getElementById(`admin-discount-${productId}`)
      : document.getElementById(`admin-discount-mob-${productId}`);
    if (otherInput) otherInput.value = newDiscount;
    saveProductsToStorage();
    syncProductToD1(productId, p, false);
    renderProducts();
    showToast(`"${p.brandName}" এর জন্য ${newDiscount}% ডিসকাউন্ট নির্ধারিত হয়েছে!`, "success");
  }
}

// Quick adjust stock count (+10, -10, etc.) from Mobile Cards
function changeAdminStockQty(productId, delta) {
  const mobInput = document.getElementById(`admin-stock-mob-${productId}`);
  const deskInput = document.getElementById(`admin-stock-${productId}`);
  const input = mobInput || deskInput;
  if (!input) return;
  let val = parseInt(normalizeBengaliNumerals(input.value), 10) || 0;
  val = Math.max(0, val + delta);
  if (mobInput) mobInput.value = val;
  if (deskInput) deskInput.value = val;
}

// Toggle Add New Product Collapsible Accordion on Mobile & Desktop
function toggleAddNewProductAccordion() {
  const container = document.getElementById("addNewProductContainer");
  const arrow = document.getElementById("addNewProductArrow");
  const btn = document.getElementById("addNewProductBtn");
  if (!container) return;
  const isHidden = container.classList.contains("hidden");
  if (isHidden) {
    container.classList.remove("hidden");
    if (arrow) arrow.style.transform = "rotate(180deg)";
    if (btn) btn.setAttribute("aria-expanded", "true");
  } else {
    container.classList.add("hidden");
    if (arrow) arrow.style.transform = "rotate(0deg)";
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
}

// Add new product from Admin Modal
function handleAddNewProduct(e) {
  e.preventDefault();
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }

  const brandName = sanitizeInput(document.getElementById("newBrandName").value);
  const genericName = sanitizeInput(document.getElementById("newGenericName").value);
  const manufacturer = sanitizeInput(document.getElementById("newManufacturer").value) || "Bangladesh Pharma";
  const category = document.getElementById("newCategory").value;
  const form = sanitizeInput(document.getElementById("newForm").value) || "Tablet";
  const piecesPerStrip = parseInt(normalizeBengaliNumerals(document.getElementById("newPiecesPerStrip")?.value || ""), 10) || 10;
  const pricePerPiece = parseFloat(normalizeBengaliNumerals(document.getElementById("newPricePerPiece")?.value || ""));
  const pricePerStrip = parseFloat(normalizeBengaliNumerals(document.getElementById("newPricePerStrip")?.value || "")) || (pricePerPiece * piecesPerStrip);
  const rawStock = document.getElementById("newStock")?.value;
  const parsedStock = parseInt(normalizeBengaliNumerals(rawStock || ""), 10);
  const stock = isNaN(parsedStock) ? 100 : parsedStock;
  const discountPercent = parseInt(normalizeBengaliNumerals(document.getElementById("newDiscount")?.value || ""), 10) || 0;
  const indication = sanitizeInput(document.getElementById("newIndication").value) || "ডাক্তারের পরামর্শ অনুযায়ী সেব্য।";
  const rawImageUrl = document.getElementById("newImageUrl")?.value.trim() || "";
  const imageUrl = rawImageUrl ? sanitizeUrl(rawImageUrl) : null;

  if (!brandName || !genericName || isNaN(pricePerPiece) || pricePerPiece <= 0) {
    showToast("ওষুধের নাম, জেনেরিক এবং সঠিক মূল্য অবশ্যই পূরণ করতে হবে।", "error");
    return;
  }

  const matchedComp = typeof PHARMA_COMPANIES !== "undefined"
    ? PHARMA_COMPANIES.find(c => c.id !== "all" && manufacturer.toLowerCase().includes(c.id))
    : null;
  const newId = "med-" + Date.now();
  const newProduct = {
    id: newId,
    brandName: brandName,
    genericName: genericName,
    dgdaReg: "DAR No: DGDA-" + Math.floor(100 + Math.random() * 900),
    manufacturer: manufacturer,
    companyBadge: manufacturer.toUpperCase(),
    companyKey: matchedComp ? matchedComp.id : undefined,
    category: category,
    form: form,
    piecesPerStrip: piecesPerStrip,
    pricePerPiece: pricePerPiece,
    pricePerStrip: pricePerStrip,
    discountPercent: discountPercent,
    stock: stock,
    imageUrl: imageUrl,
    packType: category === "surgical" ? "syringe" : category === "herbal" ? "bottle_herbal" : "box_square",
    packColor: "#0f766e",
    stripColor: "#f0fdfa",
    pillColor: "#ffffff",
    indication: indication,
    dosage: "রেজিস্টার্ড চিকিৎসকের পরামর্শ অনুযায়ী সেবন করুন।",
    inStock: stock > 0
  };

  STATE.products.unshift(newProduct);
  STATE.adminProductPage = 1;
  saveProductsToStorage();
  syncProductToD1(newId, newProduct, false);
  renderCategories();
  renderCompanies();
  renderProducts();
  renderAdminProductsTable();

  // Reset form
  document.getElementById("addNewProductForm")?.reset();
  showToast(`নতুন ওষুধ "${brandName}" সফলভাবে ডাটাবেজে যুক্ত হয়েছে!`, "success");
}

// Delete product
function deleteAdminProduct(productId) {
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }
  if (confirm("আপনি কি নিশ্চিত এই ওষুধটি মুছে ফেলতে চান?")) {
    STATE.products = STATE.products.filter(p => p.id !== productId);
    saveProductsToStorage();
    syncProductToD1(productId, null, true);
    renderCategories();
    renderCompanies();
    renderProducts();
    renderAdminProductsTable();
    showToast("ওষুধটি তালিকা থেকে অপসারিত হয়েছে।", "info");
  }
}

// Reset products to default
function resetProductsToDefault() {
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }
  if (confirm("আপনি কি নিশ্চিত সমস্ত ওষুধ ডিফল্ট মেডেক্স ও ড্রিমস ডাটাবেজে রিসেট করতে চান? আপনার কাস্টম পরিবর্তন মুছে যাবে।")) {
    STATE.products = [...INITIAL_MEDICINES];
    localStorage.removeItem("oshudh_products");
    localStorage.setItem("oshudh_db_version", DB_VERSION);
    saveProductsToStorage();
    renderCategories();
    renderCompanies();
    renderProducts();
    renderAdminProductsTable();
    showToast("মেডেক্স ও ড্রিমস ডাটাবেজ সফলভাবে রিসেট ও রিফ্রেশ করা হয়েছে।", "success");
  }
}

// Render Admin Orders Table with Status Controller & Delete Option
function renderAdminOrdersTable() {
  const container = document.getElementById("adminOrdersList");
  if (!container) return;

  updateAdminOrdersBadge();

  if (STATE.orders.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 text-slate-600 bg-slate-50/60 rounded-3xl border border-dashed border-slate-200">
        <div class="w-16 h-16 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-3">
          <svg class="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
        </div>
        <h4 class="text-base font-bold text-slate-700">এখনও কোনো অর্ডার পাওয়া যায়নি</h4>
        <p class="text-xs text-slate-500 mt-1">কাস্টমাররা অর্ডার করলে তা স্বয়ংক্রিয়ভাবে এই তালিকায় যুক্ত হবে।</p>
      </div>
    `;
    return;
  }

  container.innerHTML = STATE.orders.map(order => {
    // Determine status: "pending" | "confirmed" | "cancelled"
    const st = order.statusCode || (
      order.status && (order.status.includes("Pending") || order.status.includes("গ্রহণ")) ? "pending" :
      order.status && (order.status.includes("কনফার্ম") || order.status.includes("নিশ্চিত")) ? "confirmed" :
      order.status && (order.status.includes("বাতিল") || order.status.includes("ক্যানসেল")) ? "cancelled" : "pending"
    );

    let statusBadgeHtml = "";
    if (st === "confirmed") {
      statusBadgeHtml = `
        <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5 shadow-2xs">
          <svg class="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          <span>অর্ডার কনফার্ম / প্রস্তুত (Confirmed)</span>
        </span>
      `;
    } else if (st === "cancelled") {
      statusBadgeHtml = `
        <span class="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1.5 shadow-2xs">
          <svg class="w-3.5 h-3.5 text-rose-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          <span>অর্ডার বাতিল (Cancelled)</span>
        </span>
      `;
    } else {
      statusBadgeHtml = `
        <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1.5 shadow-2xs">
          <svg class="w-3.5 h-3.5 text-amber-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span>অর্ডার গ্রহণ করা হয়েছে (Pending)</span>
        </span>
      `;
    }

    return `
      <div class="bg-white border ${st === 'confirmed' ? 'border-emerald-300 shadow-emerald-600/5' : st === 'cancelled' ? 'border-rose-200 opacity-90' : 'border-slate-200'} rounded-2xl p-3.5 sm:p-5 shadow-sm text-xs mb-3.5 transition-all">
        
        <!-- Header row: Order ID, Date, Status Badge, Permanent Delete Button -->
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 mb-2.5">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-bold text-xs sm:text-sm text-slate-900 font-mono bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">${escapeHtml(order.id)}</span>
            <span class="text-slate-600 text-[10px] sm:text-[11px]">${escapeHtml(order.createdAt)}</span>
          </div>

          <div class="flex items-center gap-2 flex-wrap">
            ${statusBadgeHtml}
            
            <!-- Permanent Delete (Cross) Button -->
            <button 
              onclick="deleteAdminOrder('${escapeHtml(order.id)}')" 
              class="min-h-[44px] min-w-[44px] px-2.5 py-1.5 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white rounded-lg font-bold text-xs border border-rose-200 hover:border-rose-600 transition flex items-center justify-center gap-1 cursor-pointer"
              title="এই অর্ডারটি তালিকা থেকে চিরতরে মুছে ফেলুন"
              aria-label="অর্ডার ${escapeHtml(order.id)} মুছুন">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              <span class="hidden xs:inline">মুছুন</span>
            </button>
          </div>
        </div>

        <!-- Customer & Delivery Information Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 p-2.5 sm:p-3 rounded-xl border border-slate-200/80 mb-3 text-slate-700 text-xs">
          <div><span class="text-slate-600 block text-[10px] font-bold uppercase">গ্রাহকের নাম ও ফোন</span><strong class="text-slate-900 text-xs">${escapeHtml(order.customerName)}</strong> <span class="font-mono text-slate-600">(${escapeHtml(order.phone)})</span></div>
          <div><span class="text-slate-600 block text-[10px] font-bold uppercase">ডেলিভারি ঠিকানা ও এলাকা</span><span class="font-medium text-slate-800">${escapeHtml(order.address)}, <strong>${escapeHtml(order.district)}</strong></span></div>
          <div><span class="text-slate-600 block text-[10px] font-bold uppercase">পেমেন্ট মেথড</span><span class="font-mono font-bold uppercase ${order.paymentMethod === 'cod' ? 'text-teal-700' : 'text-pink-600'}">${escapeHtml(order.paymentMethod)}</span> ${order.onlineTrxId ? `<span class="bg-pink-100 text-pink-800 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">Trx: ${escapeHtml(order.onlineTrxId)}</span>` : ""} ${order.onlineSenderNumber ? `<span class="bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">প্রেরক: ${escapeHtml(order.onlineSenderNumber)}</span>` : ""}</div>
        </div>

        <!-- Ordered Medicines List -->
        <div class="bg-slate-50/70 p-3 rounded-xl border border-slate-200/60 mb-3">
          <strong class="text-slate-800 block mb-1.5 font-bold flex items-center gap-1.5">
            <span class="flex items-center gap-1.5"><svg class="w-4 h-4 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>অর্ডারকৃত ওষুধের বিবরণ:</span>
          </strong>
          <ul class="divide-y divide-slate-100 text-slate-600 space-y-1">
            ${order.items.map(i => `
              <li class="pt-1 flex items-center justify-between text-xs">
                <span><strong>${escapeHtml(i.brandName)}</strong> - ${i.qty} ${i.unit === "strip" ? "পাতা" : "পিস"}</span>
                <span class="font-mono font-bold text-slate-800">৳${i.subtotal}</span>
              </li>
            `).join("")}
          </ul>
          <div class="mt-2.5 pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-800 text-xs">
            <span>ডেলিভারি চার্জ: <span class="font-mono">${order.isFreeDelivery ? '<span class="text-emerald-700 font-bold">ফ্রি (৳০)</span>' : `৳${order.deliveryFee}`}</span></span>
            <span class="text-teal-800 text-sm font-bold font-mono">সর্বমোট: ৳${Math.round(order.grandTotal)}</span>
          </div>
          ${order.notes ? `<div class="mt-2 pt-2 border-t border-slate-200/60 text-slate-600 text-[11px]"><strong>গ্রাহকের বিশেষ নির্দেশনা (Notes):</strong> ${escapeHtml(order.notes)}</div>` : ''}
        </div>

        <!-- Attached Prescription Section (If uploaded by customer) -->
        ${order.prescriptionData ? `
          <div class="bg-teal-50/90 border border-teal-200 p-2.5 sm:p-3 rounded-xl mb-3 flex items-center justify-between gap-2 shadow-2xs">
            <div class="flex items-center gap-2 min-w-0">
              <div class="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center flex-shrink-0"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg></div>
              <div class="min-w-0">
                <span class="font-bold text-teal-950 text-xs block truncate">ডাক্তারের প্রেসক্রিপশন সংযুক্ত</span>
                <span class="text-[10px] text-teal-700 font-mono truncate block">${escapeHtml(order.prescriptionName || 'প্রেসক্রিপশন ছবি')}</span>
              </div>
            </div>
            <button 
              onclick="viewAdminPrescription('${escapeHtml(order.id)}')" 
              class="min-h-[44px] px-3.5 py-2 bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
              aria-label="প্রেসক্রিপশন দেখুন">
              <span class="flex items-center gap-1.5"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>প্রেসক্রিপশন দেখুন</span>
            </button>
          </div>
        ` : ""}

        <!-- Action Buttons: Status Changer & Customer Contact (Responsive: Stack on Mobile, Flex on Desktop) -->
        <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-t border-slate-100">
          
          <!-- Order Status Controller Group (3 Equal Buttons on Mobile, Flex on Desktop) -->
          <div class="grid grid-cols-3 gap-1.5 w-full sm:w-auto">
            <!-- 1. Accept / Pending Button -->
            <button 
              onclick="updateOrderStatus('${escapeHtml(order.id)}', 'pending')" 
              class="min-h-[44px] py-2 px-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${st === 'pending' ? 'bg-amber-500 text-white shadow-sm ring-2 ring-amber-300' : 'bg-slate-100 hover:bg-amber-100 text-slate-700 border border-slate-200'}">
              <span class="flex items-center gap-1"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>গ্রহণ</span>
            </button>

            <!-- 2. Confirm Button -->
            <button 
              onclick="updateOrderStatus('${escapeHtml(order.id)}', 'confirmed')" 
              class="min-h-[44px] py-2 px-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${st === 'confirmed' ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-300' : 'bg-slate-100 hover:bg-emerald-100 text-slate-700 border border-slate-200'}">
              <span class="flex items-center gap-1"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>কনফার্ম</span>
            </button>

            <!-- 3. Cancel Button -->
            <button 
              onclick="updateOrderStatus('${escapeHtml(order.id)}', 'cancelled')" 
              class="min-h-[44px] py-2 px-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${st === 'cancelled' ? 'bg-rose-600 text-white shadow-sm ring-2 ring-rose-300' : 'bg-slate-100 hover:bg-rose-100 text-slate-700 border border-slate-200'}">
              <span class="flex items-center gap-1"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/></svg>বাতিল</span>
            </button>
          </div>

          <!-- Customer Contact Group -->
          <div class="grid grid-cols-2 gap-2 w-full sm:w-auto">
            <a href="tel:${escapeHtml(order.phone)}" class="min-h-[44px] py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition">
              <svg class="w-3.5 h-3.5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <span>কল দিন</span>
            </a>
            <a href="https://wa.me/88${order.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`আসসালামু আলাইকুম! নিউ কচি ড্রাগস্ সেন্টার (ঈশ্বরদী) থেকে আপনার অর্ডার ${order.id} প্রসঙ্গে যোগাযোগ করছি।`)}" target="_blank" class="min-h-[44px] py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition shadow-xs">
              <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.148.568 4.167 1.558 5.918l-1.654 6.046 6.223-1.632c1.701.928 3.651 1.455 5.727 1.455 6.627 0 12-5.373 12-12 0-6.627-5.373-12-12-12z"/></svg>
              <span>হোয়াটসঅ্যাপ</span>
            </a>
          </div>

        </div>

      </div>
    `;
  }).join("");
}

// Update Order Status (Pending, Confirmed, Cancelled)
function updateOrderStatus(orderId, newStatus) {
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }

  const order = STATE.orders.find(o => o.id === orderId);
  if (!order) return;

  order.statusCode = newStatus;
  if (newStatus === "pending") {
    order.status = "অর্ডার গ্রহণ করা হয়েছে (Pending)";
    showToast(`অর্ডার ${orderId} সফলভাবে গ্রহণ করা হয়েছে (Pending)।`, "info");
  } else if (newStatus === "confirmed") {
    order.status = "অর্ডার নিশ্চিত ও প্রস্তুত (Confirmed)";
    showToast(`অর্ডার ${orderId} সফলভাবে কনফার্ম করা হয়েছে!`, "success");
  } else if (newStatus === "cancelled") {
    order.status = "অর্ডার বাতিল করা হয়েছে (Cancelled)";
    showToast(`অর্ডার ${orderId} বাতিল করা হয়েছে।`, "warning");
  }

  saveOrdersToStorage();
  renderAdminOrdersTable();
  updateAdminOrdersBadge();

  // Cloudflare D1 Order Status Update
  if (window.location.protocol !== "file:") {
    fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: orderId, status: order.status, statusCode: order.statusCode })
    }).catch(err => console.warn("D1 order status update warn:", err));
  }
}

// Permanently Delete Order from List
function deleteAdminOrder(orderId) {
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক এই কাজ করতে পারবেন।", "error");
    return;
  }

  if (confirm(`আপনি কি নিশ্চিত অর্ডার নম্বর "${orderId}" চিরতরে মুছে ফেলতে চান? এটি আর ফিরিয়ে আনা যাবে না।`)) {
    STATE.orders = STATE.orders.filter(o => o.id !== orderId);
    saveOrdersToStorage();
    renderAdminOrdersTable();
    updateAdminOrdersBadge();

    // Cloudflare D1 Order Deletion
    if (window.location.protocol !== "file:") {
      fetch(`/api/orders?id=${encodeURIComponent(orderId)}`, { method: "DELETE" })
        .catch(err => console.warn("D1 delete order warn:", err));
    }
    showToast(`অর্ডার ${orderId} তালিকা থেকে চিরতরে মুছে ফেলা হয়েছে!`, "info");
  }
}

// Open Admin Prescription Viewer Modal
function viewAdminPrescription(orderId) {
  if (!isAdminLoggedIn()) {
    showToast("অনুমতি নেই! শুধুমাত্র ফার্মেসি মালিক প্রেসক্রিপশন দেখতে পারবেন।", "error");
    return;
  }

  const order = STATE.orders.find(o => o.id === orderId);
  if (!order || !order.prescriptionData) {
    showToast("এই অর্ডারে কোনো প্রেসক্রিপশন ছবি বা ফাইল পাওয়া যায়নি!", "warning");
    return;
  }

  // Validate data URI to prevent javascript: or hostile protocols
  const rawData = order.prescriptionData || "";
  const isSafeDataUri = rawData.startsWith("data:image/") || 
                        rawData.startsWith("data:application/pdf") || 
                        rawData.startsWith("https://");
  if (!isSafeDataUri) {
    showToast("নিরাপত্তা সতর্কতা: প্রেসক্রিপশন ফাইলের ফরম্যাট ঝুঁকিপূর্ণ বা অবৈধ!", "error");
    return;
  }

  const modal = document.getElementById("adminPrescriptionModal");
  const title = document.getElementById("adminPrescriptionTitle");
  const subtitle = document.getElementById("adminPrescriptionSubtitle");
  const img = document.getElementById("adminPrescriptionImg");
  const pdfFallback = document.getElementById("adminPrescriptionPdfFallback");
  const pdfLink = document.getElementById("adminPrescriptionPdfLink");
  const dlBtn = document.getElementById("adminPrescriptionDownloadBtn");

  if (title) title.innerText = `প্রেসক্রিপশন: ${order.customerName}`;
  if (subtitle) subtitle.innerText = `অর্ডার নম্বর: ${order.id} | ফোন: ${order.phone} | ঠিকানা: ${order.address}, ${order.district}`;

  const isPdf = order.prescriptionData.startsWith("data:application/pdf") || 
                (order.prescriptionName && order.prescriptionName.toLowerCase().endsWith(".pdf"));

  if (isPdf) {
    if (img) img.classList.add("hidden");
    if (pdfFallback) pdfFallback.classList.remove("hidden");
    if (pdfLink) pdfLink.href = order.prescriptionData;
    if (dlBtn) {
      dlBtn.href = order.prescriptionData;
      dlBtn.download = `Prescription-${order.id}.pdf`;
    }
  } else {
    if (pdfFallback) pdfFallback.classList.add("hidden");
    if (img) {
      img.classList.remove("hidden");
      img.src = order.prescriptionData;
    }
    if (dlBtn) {
      dlBtn.href = order.prescriptionData;
      dlBtn.download = `Prescription-${order.id}.jpg`;
    }
  }

  if (modal) {
    if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }
}

function closePrescriptionModal() {
  const modal = document.getElementById("adminPrescriptionModal");
  if (modal) modal.classList.add("hidden");
  if (!document.getElementById("adminModal") || document.getElementById("adminModal").classList.contains("hidden")) {
    document.body.classList.remove("overflow-hidden");
  }
  if (typeof window.onModalClose === "function") window.onModalClose();
}

function printPrescription() {
  const img = document.getElementById("adminPrescriptionImg");
  if (!img || !img.src) {
    showToast("প্রিন্ট করার মতো প্রেসক্রিপশন নেই!", "warning");
    return;
  }
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>প্রেসক্রিপশন প্রিন্ট - নিউ কচি ড্রাগস্ সেন্টার</title>
        <style>
          body { margin: 20px; font-family: sans-serif; text-align: center; }
          img { max-width: 95%; max-height: 85vh; object-fit: contain; border: 1px solid #ccc; padding: 5px; border-radius: 8px; }
          h2 { color: #0d9488; margin-bottom: 2px; }
          p { color: #555; font-size: 13px; margin-top: 0; }
        </style>
      </head>
      <body>
        <h2>নিউ কচি ড্রাগস্ সেন্টার | ঈশ্বরদী, পাবনা</h2>
        <p>মোবাইল ও হোয়াটসঅ্যাপ: 01712-290294 | পোস্ট অফিস মোড়, হাসপাতাল রোড</p>
        <img src="${img.src}" onload="window.print();window.close();" />
      </body>
    </html>
  `);
  printWindow.document.close();
}

// ================= CONTACT INTEGRATIONS =================

// WhatsApp Direct
function triggerWhatsApp(message = "") {
  const defaultText = message || "আসসালামু আলাইকুম! 'নিউ কচি ড্রাগস্ সেন্টার' (ঈশ্বরদী, পাবনা) থেকে ওষুধ অর্ডার বা পরামর্শের জন্য যোগাযোগ করছি।";
  const url = `https://wa.me/8801712290294?text=${encodeURIComponent(defaultText)}`;
  window.open(url, "_blank");
}

function contactWhatsAppProduct(productName) {
  const text = `আসসালামু আলাইকুম! 'নিউ কচি ড্রাগস্ সেন্টার'-এ "${productName}" ওষুধটির স্টক ও অর্ডার সম্পর্কে তথ্য জানতে চাই।`;
  triggerWhatsApp(text);
}

function requestDIMSMedicine(query) {
  const text = `আসসালামু আলাইকুম! 'নিউ কচি ড্রাগস্ সেন্টার' (ঈশ্বরদী) থেকে ড্রিমস (DIMS) / মেডেক্স স্পেশাল অর্ডারের জন্য যোগাযোগ করছি।\nআমি "${query}" ওষুধটি অর্ডার করতে চাচ্ছি। এই ওষুধটির সঠিক মূল্য, পাওয়ার ও প্রাপ্যতা জানাবেন দয়া করে।`;
  triggerWhatsApp(text);
}

// Gmail Direct
function triggerGmail(subject = "", body = "") {
  const defaultSubject = subject || "নিউ কচি ড্রাগস্ সেন্টার - ওষুধ সংক্রান্ত তথ্য ও প্রেসক্রিপশন";
  const defaultBody = body || "আসসালামু আলাইকুম,\n\nআমি 'নিউ কচি ড্রাগস্ সেন্টার' (ঈশ্বরদী, পাবনা) ফার্মেসি থেকে ওষুধ ক্রয়ের জন্য অনুসন্ধান করতে চাচ্ছি।\nআমার প্রেসক্রিপশন / ওষুধের বিবরণ নিচে দেওয়া হলো:\n\n\nধন্যবাদ,";
  const mailtoUrl = `mailto:newkochidrugs@gmail.com?subject=${encodeURIComponent(defaultSubject)}&body=${encodeURIComponent(defaultBody)}`;
  window.location.href = mailtoUrl;
}

// Messenger Direct with friendly prompt
function triggerMessenger() {
  if (confirm("নিউ কচি ড্রাগস্ সেন্টারের সাথে ফেসবুক মেসেঞ্জারে যুক্ত হতে চান? আপনি চাইলে দ্রুততম সেবা পেতে আমাদের অফিশিয়াল হোয়াটসঅ্যাপেও (01712-290294) সরাসরি কথা বলতে পারেন।\n\n'OK' চাপলে ফেসবুক পেজ খুলবে, 'Cancel' চাপলে হোয়াটসঅ্যাপে চ্যাট হবে।")) {
    window.open("https://www.facebook.com", "_blank");
  } else {
    triggerWhatsApp();
  }
}

// ================= TOAST NOTIFICATION =================

function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  const bgColors = {
    success: "bg-teal-700 text-white border-teal-800 shadow-teal-900/20",
    error: "bg-rose-600 text-white border-rose-700 shadow-rose-900/20",
    warning: "bg-amber-600 text-white border-amber-700 shadow-amber-900/20",
    info: "bg-slate-800 text-white border-slate-900 shadow-slate-900/20"
  };

  const icons = {
    success: `<svg class="w-5 h-5 text-emerald-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    error: `<svg class="w-5 h-5 text-rose-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    warning: `<svg class="w-5 h-5 text-amber-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
    info: `<svg class="w-5 h-5 text-teal-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
  };

  // Strip leading emoji from message to keep toast pure vector SVG
  const cleanMessage = message.replace(/^[\u{1F300}-\u{1F9FF}\u{2600}-\u{27BF}\s]+/u, '');

  toast.className = `px-4 py-3 rounded-xl shadow-lg border text-xs sm:text-sm font-medium flex items-center justify-between gap-3 transform transition-all duration-300 translate-y-2 opacity-0 pointer-events-auto cursor-pointer ${bgColors[type] || bgColors.info}`;
  toast.onclick = () => toast.remove();
  toast.innerHTML = `
    <div class="flex items-center gap-2.5">
      ${icons[type] || icons.info}
      <span>${cleanMessage}</span>
    </div>
    <span class="text-white/70 hover:text-white ml-2 cursor-pointer flex items-center" title="বন্ধ করুন" aria-label="নোটিফিকেশন বন্ধ করুন"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg></span>
  `;

  container.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  }, 10);

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ================= CLOUDFLARE D1 CLOUD REAL-TIME SYNC =================

window.CLOUDFLARE_D1_STATE = {
  isConnected: false,
  statusMessage: "যাচাই হচ্ছে..."
};

// Notification sound synthesizer using Web Audio API (zero external assets needed)
function playOrderNotificationChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(659.25, now);
    gain1.gain.setValueAtTime(0.25, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.35);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(880, now + 0.12);
    gain2.gain.setValueAtTime(0.3, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.12);
    osc2.stop(now + 0.55);
  } catch (e) {
    console.log("Audio chime error or permission blocked:", e);
  }
}

async function syncOrdersFromD1(isInitial = false) {
  const res = await fetch("/api/orders", { cache: "no-store" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  if (!data || !data.ok || !Array.isArray(data.orders)) return;

  let hasNewOrder = false;
  const knownIds = new Set(STATE.orders.map(o => o.id));
  data.orders.forEach(orderData => {
    if (!knownIds.has(orderData.id)) {
      if (!isInitial) hasNewOrder = true;
    }
  });

  if (data.orders.length > 0 || isInitial) {
    // Merge remote orders with any unsynced local orders
    const remoteMap = new Map(data.orders.map(o => [o.id, o]));
    STATE.orders.forEach(localOrder => {
      if (!remoteMap.has(localOrder.id)) {
        remoteMap.set(localOrder.id, localOrder);
      }
    });
    STATE.orders = Array.from(remoteMap.values());
    saveOrdersToStorage();
    updateAdminOrdersBadge();
    if (isAdminLoggedIn()) renderAdminOrdersTable();
  }

  if (hasNewOrder) {
    playOrderNotificationChime();
    showToast("নতুন একটি কাস্টমার অর্ডার এসেছে! অর্ডার তালিকা দেখুন।", "success");
  }
}

async function syncProductsFromD1() {
  const res = await fetch("/api/products", { cache: "no-store" });
  if (!res.ok) return;
  const data = await res.json();
  if (!data || !data.ok || !Array.isArray(data.products)) return;

  let changed = false;
  data.products.forEach(item => {
    if (item.isDeleted) {
      const before = STATE.products.length;
      STATE.products = STATE.products.filter(p => p.id !== item.id);
      if (STATE.products.length !== before) changed = true;
    } else if (item.data && item.data.id) {
      const idx = STATE.products.findIndex(p => p.id === item.data.id);
      if (idx > -1) {
        STATE.products[idx] = item.data;
        changed = true;
      } else {
        STATE.products.unshift(item.data);
        changed = true;
      }
    }
  });

  if (changed) {
    saveProductsToStorage();
    renderCategories();
    renderCompanies();
    renderProducts();
    if (isAdminLoggedIn()) renderAdminProductsTable();
  }
}

// Initialize synchronization with Cloudflare D1
function initFirebaseRealtimeSync() {
  if (window.location.protocol === "file:") {
    window.CLOUDFLARE_D1_STATE.isConnected = false;
    window.CLOUDFLARE_D1_STATE.statusMessage = "লোকাল প্রিভিউ মোড (Offline)";
    updateFirebaseUIStatus();
    return;
  }

  fetch("/api/health", { cache: "no-store" })
    .then(res => res.json())
    .then(async (health) => {
      if (health && health.ok) {
        window.CLOUDFLARE_D1_STATE.isConnected = true;
        window.CLOUDFLARE_D1_STATE.statusMessage = "Cloudflare D1 সংযুক্ত (Live)";
        updateFirebaseUIStatus();
        await syncOrdersFromD1(true);
        await syncProductsFromD1();
        if (!window._d1PollInterval) {
          window._d1PollInterval = setInterval(() => {
            syncOrdersFromD1(false).catch(() => {});
          }, 20000);
        }
      } else {
        throw new Error(health?.error || "D1 offline");
      }
    })
    .catch((err) => {
      console.warn("Cloudflare D1 offline fallback:", err);
      window.CLOUDFLARE_D1_STATE.isConnected = false;
      window.CLOUDFLARE_D1_STATE.statusMessage = "লোকাল মোড (Offline)";
      updateFirebaseUIStatus();
    });
}

function updateFirebaseUIStatus() {
  const badge = document.getElementById("firebaseStatusBadge");
  const icon = document.getElementById("firebaseStatusIcon");
  const text = document.getElementById("firebaseStatusText");
  const isConnected = window.CLOUDFLARE_D1_STATE && window.CLOUDFLARE_D1_STATE.isConnected;

  if (badge && text) {
    if (isConnected) {
      badge.className = "text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border-emerald-200 shadow-2xs";
      if (icon) {
        icon.setAttribute("class", "w-3.5 h-3.5 text-emerald-600 flex-shrink-0");
        icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>`;
      }
      text.innerText = "Cloudflare D1 সংযুক্ত (Live)";
    } else {
      badge.className = "text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 bg-amber-50 text-amber-800 border-amber-200";
      if (icon) {
        icon.setAttribute("class", "w-3.5 h-3.5 text-amber-600 flex-shrink-0");
        icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>`;
      }
      text.innerText = "লোকাল মোড (Offline)";
    }
  }
}

async function testFirebaseCloudSync() {
  playOrderNotificationChime();
  if (window.location.protocol === "file:") {
    showToast("লোকাল ফাইল মোডে আছেন। লাইভ Cloudflare D1 দেখতে ওয়েবসাইট লিংক ব্যবহার করুন।", "info");
    return;
  }
  try {
    const res = await fetch("/api/health", { cache: "no-store" });
    const data = await res.json();
    if (data && data.ok) {
      window.CLOUDFLARE_D1_STATE.isConnected = true;
      updateFirebaseUIStatus();
      await syncOrdersFromD1(false);
      showToast("Cloudflare D1 ক্লাউড ডাটাবেজ সম্পূর্ণ সক্রিয় ও সংযুক্ত রয়েছে!", "success");
    } else {
      showToast("Cloudflare D1 সংযোগ পাওয়া যায়নি।", "warning");
    }
  } catch (e) {
    showToast("সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি।", "warning");
  }
}

// ================= PROGRESSIVE WEB APP (PWA) INSTALL & MANAGEMENT =================

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        console.log('PWA ServiceWorker registered successfully:', reg.scope);
      })
      .catch((err) => {
        console.log('PWA ServiceWorker registration failed:', err);
      });
  });
}

// Store beforeinstallprompt event
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent immediate browser dialog
  e.preventDefault();
  deferredInstallPrompt = e;
  console.log('PWA install prompt ready and stored');
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  showToast("নিউ কচি ড্রাগস্ সেন্টার অ্যাপ ডিভাইসে সফলভাবে ইনস্টল হয়েছে!", "success");
});

// Main PWA Install Function triggered by buttons
function installPWAApp() {
  // 1. If native prompt is captured (Chrome / Edge / Android)
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        showToast("অ্যাপটি হোম স্ক্রিনে ইনস্টল হচ্ছে...", "success");
      }
      deferredInstallPrompt = null;
    });
    return;
  }

  // 2. Check if already installed & running in standalone mode
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone) {
    showToast("আপনি ইতিমধ্যেই নিউ কচি ড্রাগস্ সেন্টার অ্যাপটি সফলভাবে চালাচ্ছেন!", "success");
    return;
  }

  // 3. Fallback: Show instructions modal for iOS or manual install
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const modal = document.getElementById('pwaInstallModal');
  const instructions = document.getElementById('pwaModalInstructions');
  const directBtn = document.getElementById('pwaModalDirectInstallBtn');

  if (isIOS) {
    if (instructions) {
      instructions.innerHTML = `
        <div class="font-bold text-teal-900 mb-1">আইফোন বা আইপ্যাডে ইনস্টল করুন:</div>
        <div class="flex items-start gap-2 text-slate-700">
          <span class="w-5 h-5 rounded-full bg-teal-200 text-teal-800 font-bold flex items-center justify-center flex-shrink-0 text-[10px] mt-0.5">১</span>
          <span>সাফারি ব্রাউজারের নিচে শেয়ার বাটনে <strong>(Share ⎋)</strong> ট্যাপ করুন।</span>
        </div>
        <div class="flex items-start gap-2 text-slate-700">
          <span class="w-5 h-5 rounded-full bg-teal-200 text-teal-800 font-bold flex items-center justify-center flex-shrink-0 text-[10px] mt-0.5">২</span>
          <span>একটু নিচে স্ক্রল করে <strong>'Add to Home Screen' (হোম স্ক্রিনে যোগ করুন)</strong> সিলেক্ট করুন।</span>
        </div>
        <div class="flex items-start gap-2 text-slate-700">
          <span class="w-5 h-5 rounded-full bg-teal-200 text-teal-800 font-bold flex items-center justify-center flex-shrink-0 text-[10px] mt-0.5">৩</span>
          <span>উপরে ডানপাশে <strong>'Add'</strong> চাপলেই আপনার ফোনের স্ক্রিনে অ্যাপ চলে আসবে!</span>
        </div>
      `;
    }
    if (directBtn) directBtn.style.display = 'none';
  } else {
    // Android or Desktop without immediate prompt
    if (instructions) {
      instructions.innerHTML = `
        <div class="font-bold text-teal-900 mb-1">অ্যান্ড্রয়েড ও কম্পিউটার ইনস্টলেশন:</div>
        <div class="flex items-start gap-2 text-slate-700">
          <span class="w-5 h-5 rounded-full bg-teal-200 text-teal-800 font-bold flex items-center justify-center flex-shrink-0 text-[10px] mt-0.5">১</span>
          <span>ব্রাউজারের উপরের ডানপাশে থ্রি-ডট (⋮) মেনুতে চাপ দিন।</span>
        </div>
        <div class="flex items-start gap-2 text-slate-700">
          <span class="w-5 h-5 rounded-full bg-teal-200 text-teal-800 font-bold flex items-center justify-center flex-shrink-0 text-[10px] mt-0.5">২</span>
          <span><strong>'Install App'</strong> বা <strong>'Add to Home Screen' (হোম স্ক্রিনে যোগ)</strong> চাপুন।</span>
        </div>
      `;
    }
    if (directBtn) directBtn.style.display = 'inline-flex';
  }

  if (modal) {
    if (typeof window.onModalOpen === "function") window.onModalOpen(modal);
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  } else {
    showToast("আপনার ব্রাউজারের থ্রি-ডট (⋮) মেনু থেকে 'Install App' চাপুন।", "info");
  }
}

function triggerNativeInstallPrompt() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    closePwaModal();
  } else {
    showToast("ব্রাউজারের থ্রি-ডট (⋮) মেনু থেকে 'Install App' নির্বাচন করুন।", "info");
    closePwaModal();
  }
}

function closePwaModal() {
  const modal = document.getElementById('pwaInstallModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (typeof window.onModalClose === "function") window.onModalClose();
  }
}

// ================= PERMANENT PURGE OF "POWERED BY NETLIFY" =================
// Actively scrubs away any Netlify deploy badge, iframe, drawer, or injected script
function purgeNetlifyBadges() {
  try {
    const selectors = [
      '[data-netlify-deploy-id]',
      '.netlify-badge',
      '#netlify-badge',
      '.netlify-drawer',
      'netlify-drawer',
      'netlify-feedback-widget',
      'iframe[src*="netlify" i]',
      'iframe[title*="Netlify" i]',
      'a[href*="netlify.com" i]',
      'button[aria-label*="netlify" i]',
      'div[id*="netlify" i]',
      'div[class*="netlify" i]',
      'div[class*="feedback" i]',
      'a[href*="netlify" i]'
    ];
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.style.setProperty('display', 'none', 'important');
        el.style.setProperty('visibility', 'hidden', 'important');
        el.style.setProperty('opacity', '0', 'important');
        el.style.setProperty('pointer-events', 'none', 'important');
        try { el.remove(); } catch(e) {}
      });
    });

    // Walk through elements to catch any floating badge containing "Netlify"
    document.querySelectorAll('a, button, div, span, p').forEach(el => {
      if (el.children.length <= 3) {
        const text = (el.textContent || '').trim().toLowerCase();
        if (text.includes('powered by netlify') || (text.includes('netlify') && text.includes('powered'))) {
          const target = el.closest('div[style*="fixed"], div[class*="fixed"], a, button') || el;
          target.style.setProperty('display', 'none', 'important');
          target.style.setProperty('visibility', 'hidden', 'important');
          try { target.remove(); } catch(e) {}
        }
      }
    });
  } catch (e) {
    // Silent
  }
}

// Purge immediately and on recurring intervals + DOM mutations
if (typeof document !== 'undefined') {
  purgeNetlifyBadges();
  document.addEventListener('DOMContentLoaded', purgeNetlifyBadges);
  window.addEventListener('load', () => {
    purgeNetlifyBadges();
    setInterval(purgeNetlifyBadges, 500);
  });
  if (window.MutationObserver) {
    try {
      const netlifyObserver = new MutationObserver(() => purgeNetlifyBadges());
      netlifyObserver.observe(document.documentElement, { childList: true, subtree: true });
    } catch(e) {}
  }
}
