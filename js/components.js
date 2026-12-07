import { categories, devices, categoryById } from "./data.js";
import { getCollection, getFavorites, getWishlist, getNotes } from "./storage.js";
import { getLanguage, t, categoryName, categoryDescription, deviceCount } from "./i18n.js";

const iconPaths = {
  laptop: '<rect x="4" y="5" width="16" height="12" rx="1.7"/><path d="M2.5 20h19l-1.6-3H4.1z"/>',
  gpu: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="10" cy="12" r="4"/><path d="M17 9v6M7 3v2m4-2v2m4-2v2m-8 14v2m4-2v2m4-2v2"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.3"/><path d="M10 5h4M11 18.5h2"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9h6v6H9zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
  headphones: '<path d="M4 13v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',
  monitor: '<rect x="3" y="3.5" width="18" height="13" rx="1.7"/><path d="M12 16.5v4m-4 0h8"/>',
  console: '<path d="M5 8h14a3 3 0 0 1 2.8 3.9l-1.1 3.4a2 2 0 0 1-3.1 1L15 15h-6l-2.6 1.3a2 2 0 0 1-3.1-1L2.2 12A3 3 0 0 1 5 8Z"/><path d="M7 10v4m-2-2h4m7-1h.01M18 13h.01"/>',
  accessories: '<path d="M4 7.5h16v12H4zM7 4.5h10M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"/>'
};

export function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.accessories}</svg>`;
}

export function renderNavigation(activePage) {
  const links = [
    ["home", "Home", "index.html"],
    ["explore", "Explore", "explore.html"],
    ["compare", "Compare", "compare.html"],
    ["collection", "Collection", "collection.html"]
  ];
  return `<nav class="site-nav" aria-label="Main navigation"><div class="nav-inner">
    <a class="brand-mark" href="index.html" aria-label="TECHSPACE home"><span class="brand-symbol" aria-hidden="true">T</span><span>TECHSPACE</span></a>
    <ul class="nav-links" data-nav-links>${links.map(([page, label, href]) => `<li><a class="nav-link" href="${href}"${page === activePage ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul>
    <div class="nav-actions">
      <button class="nav-action" type="button" data-open-search aria-label="Search devices" title="Search devices (⌘K)"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.4"/><path d="m16 16 4.3 4.3"/></svg></button>
      <button class="language-toggle" type="button" data-language-toggle aria-label="Switch language to Ukrainian" title="Switch language to Ukrainian">${getLanguage() === "en" ? "УКР" : "EN"}</button>
      <a class="nav-action compare-nav" href="compare.html" aria-label="Compare devices"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14M5 12h14M5 19h14M8 3v4m8 3v4m-8 3v4"/></svg><span class="compare-badge" data-compare-badge hidden></span></a>
      <button class="nav-action" type="button" data-theme-toggle aria-label="Switch to dark mode" title="Toggle dark mode"><svg data-theme-icon viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.3 8.3 0 1 0 20.2 15.1Z"/></svg></button>
      <button class="nav-action mobile-menu-button" type="button" data-menu-toggle aria-label="Open navigation menu" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </div></nav>
  <div class="search-overlay" data-search-overlay hidden><section class="global-search-panel" role="dialog" aria-modal="true" aria-label="Search TECHSPACE"><div class="global-search-top"><span aria-hidden="true">⌕</span><label class="sr-only" for="global-search-input">Search all devices</label><input id="global-search-input" type="search" placeholder="Search devices, brands and categories…" autocomplete="off"><button type="button" data-close-search aria-label="Close search">Esc</button></div><div class="global-search-results" data-global-search-results></div><div class="search-hint"><span>Search across the TECHSPACE catalog</span><span><kbd>Esc</kbd> to close</span></div></section></div>`;
}

export function renderFooter() {
  return `<div class="site-footer"><p><span class="footer-brand">TECHSPACE</span> &nbsp;Your personal tech universe.</p><div class="footer-links"><a href="explore.html">Explore</a><a href="compare.html">Compare</a><a href="collection.html">Collection</a></div><p>Demo catalog · Prices are illustrative</p></div>`;
}

export function renderCategoryCard(category) {
  const count = devices.filter((device) => device.category === category.id).length;
  return `<a class="category-card category-${category.id}" href="explore.html?category=${encodeURIComponent(category.id)}"><span class="category-icon">${icon(category.icon)}</span><div class="category-card-copy"><h3>${categoryName(category)}</h3><p>${categoryDescription(category)}</p></div><span class="category-count">${deviceCount(count)} <span aria-hidden="true">↗</span></span></a>`;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

export const formatPrice = (price) => Number.isFinite(price)
  ? new Intl.NumberFormat(getLanguage() === "uk" ? "uk-UA" : "en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price)
  : t("Price unavailable");

export function renderDeviceCard(device, options = {}) {
  const category = categoryById(device.category);
  const favorites = getFavorites();
  const wishlist = getWishlist();
  const collection = getCollection();
  const savedNote = options.showNotes ? (getNotes()[device.id] || "") : "";
  const selected = options.selectedView;
  const price = Number.isFinite(device.price) ? `<div class="device-price">${formatPrice(device.price)} <span class="price-note">${t("demo price")}</span></div>` : `<div class="device-price">${t("Price unavailable")}</div>`;
  const detailHref = `device.html?id=${encodeURIComponent(device.id)}`;
  const specChips = (device.keySpecs || []).slice(0, 3).map((spec) => `<span class="spec-chip">${escapeHtml(spec)}</span>`).join("");
  return `<article class="device-card" data-device-card="${escapeHtml(device.id)}">
    <div class="device-card-art"><img src="${escapeHtml(device.image)}" alt="${escapeHtml(t("{name} product illustration", { name: `${device.brand} ${device.name}` }))}" loading="lazy" data-fallback="assets/images/fallback.svg"><div class="device-card-badges"><span class="badge">${escapeHtml(categoryName(category))}</span><div class="device-card-tools"><button class="icon-button${favorites.includes(device.id) ? " is-active" : ""}" type="button" data-action="favorite" data-id="${escapeHtml(device.id)}" aria-label="${escapeHtml(t(favorites.includes(device.id) ? "Remove {name} from favorites" : "Add {name} to favorites", { name: device.name }))}" title="${escapeHtml(t(favorites.includes(device.id) ? "Remove favorite" : "Add favorite"))}">${favorites.includes(device.id) ? "♥" : "♡"}</button><button class="icon-button${wishlist.includes(device.id) ? " is-active" : ""}" type="button" data-action="wishlist" data-id="${escapeHtml(device.id)}" aria-label="${escapeHtml(t(wishlist.includes(device.id) ? "Remove {name} from wishlist" : "Add {name} to wishlist", { name: device.name }))}" title="${escapeHtml(t(wishlist.includes(device.id) ? "Remove from wishlist" : "Add to wishlist"))}">⌑</button></div></div></div>
    <div class="device-card-body"><p class="device-brand">${escapeHtml(device.brand)} <span aria-hidden="true">·</span> ${escapeHtml(device.releaseYear)}</p><h3 class="device-card-title"><a href="${detailHref}">${escapeHtml(device.name)}</a></h3><p class="device-meta">${escapeHtml(device.model || categoryName(category))}</p>${savedNote ? `<p class="device-note-preview">“${escapeHtml(savedNote.length > 90 ? `${savedNote.slice(0, 87)}…` : savedNote)}”</p>` : ""}<div class="device-key-specs">${specChips}</div><div class="device-card-bottom">${price}<div class="card-actions"><a class="button button-secondary button-small details-action" href="${detailHref}">${t("Details")} <span aria-hidden="true">↗</span></a><button class="button ${collection.includes(device.id) ? "button-secondary" : "button-primary"} button-small" type="button" data-action="${collection.includes(device.id) ? "removeCollection" : "collection"}" data-id="${escapeHtml(device.id)}">${collection.includes(device.id) ? `✓ ${t("Saved · Remove")}` : t("＋ Collection")}</button><button class="button button-secondary button-small" type="button" data-action="compare" data-id="${escapeHtml(device.id)}" aria-label="${escapeHtml(t("Compare {name}", { name: device.name }))}">${t("Compare")}</button>${options.showNotes ? `<button class="button button-secondary button-small" type="button" data-action="note" data-id="${escapeHtml(device.id)}">${t("Note")}</button>` : ""}</div></div></div>
  </article>`;
}

export function renderEmptyState({ icon: mark = "⌕", title, description, actionHref, actionLabel } = {}) {
  return `<div class="empty-state"><span class="empty-icon" aria-hidden="true">${mark}</span><h2>${escapeHtml(t(title || "Nothing here yet"))}</h2><p>${escapeHtml(t(description || "Try another search or explore the catalog."))}</p>${actionHref && actionLabel ? `<a class="button button-primary button-small" href="${actionHref}">${escapeHtml(t(actionLabel))} <span aria-hidden="true">↗</span></a>` : ""}</div>`;
}

export function renderSpecGroups(device) {
  const labels = {
    processor: "Processor", graphics: "Graphics", ram: "Memory", memory: "Memory", storage: "Storage", display: "Display", refreshRate: "Refresh rate", battery: "Battery", connectivity: "Connectivity", operatingSystem: "Operating system", architecture: "Architecture", vram: "Video memory", memoryType: "Memory type", memoryBus: "Memory bus", interface: "Interface", powerConsumption: "Power", recommendedPsu: "Recommended PSU", outputs: "Display outputs", cores: "Cores", threads: "Threads", baseFrequency: "Base frequency", boostFrequency: "Boost frequency", socket: "Socket", tdp: "TDP", cache: "Cache", memorySupport: "Memory support", cameras: "Cameras", type: "Type", noiseCancellation: "Noise cancellation", batteryLife: "Battery life", audioFeatures: "Audio features", microphone: "Microphone", weight: "Weight", waterResistance: "Water resistance", displaySize: "Display size", resolution: "Resolution", panelType: "Panel type", responseTime: "Response time", opticalDrive: "Optical drive", sensor: "Sensor", sensitivity: "Sensitivity", buttons: "Buttons", features: "Features", layout: "Layout", compatibility: "Compatibility", controls: "Controls", software: "Software", dimensions: "Dimensions", materials: "Materials"
  };
  const sectionName = t(({ laptops: "Performance & display", "graphics-cards": "Graphics & power", processors: "Core specifications", smartphones: "Display & camera", headphones: "Listening experience", monitors: "Panel & connectivity", "gaming-consoles": "Hardware & features", accessories: "Features & compatibility" })[device.category] || "Specifications");
  const rows = Object.entries(device.specifications || {}).map(([key, value]) => `<div class="spec-row"><span>${escapeHtml(t(labels[key] || key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase())))}</span><span>${escapeHtml(value || "N/A")}</span></div>`).join("");
  return `<div class="spec-groups"><section class="spec-group"><h3>${sectionName}</h3>${rows || `<div class="spec-row"><span>${t("Specifications")}</span><span>N/A</span></div>`}</section><section class="spec-group"><h3>${t("At a glance")}</h3><div class="spec-row"><span>${t("Category")}</span><span>${escapeHtml(categoryName(categoryById(device.category)))}</span></div><div class="spec-row"><span>${t("Release year")}</span><span>${escapeHtml(device.releaseYear || "N/A")}</span></div><div class="spec-row"><span>${t("Model")}</span><span>${escapeHtml(device.model || "N/A")}</span></div><div class="spec-row"><span>${t("Brand")}</span><span>${escapeHtml(device.brand || "N/A")}</span></div></section></div>`;
}

export function showToast(message) {
  let region = document.querySelector(".toast-region");
  if (!region) {
    region = document.createElement("div");
    region.className = "toast-region";
    region.setAttribute("role", "status");
    region.setAttribute("aria-live", "polite");
    document.body.append(region);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast-mark" aria-hidden="true">✓</span><span>${escapeHtml(message)}</span>`;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

export function ensureModal() {
  let backdrop = document.querySelector("[data-modal-backdrop]");
  if (backdrop) return backdrop;
  backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.dataset.modalBackdrop = "";
  backdrop.hidden = true;
  backdrop.innerHTML = `<section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div data-modal-content></div></section>`;
  backdrop.addEventListener("click", (event) => { if (event.target === backdrop) backdrop.hidden = true; });
  document.body.append(backdrop);
  return backdrop;
}
