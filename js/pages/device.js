import { devices, deviceById, categoryById } from "../data.js";
import { renderDeviceCard, renderEmptyState, renderSpecGroups, formatPrice } from "../components.js";
import { getCollection, getFavorites, getWishlist, getNotes } from "../storage.js";
import { t, categoryName, deviceDescription } from "../i18n.js";

function render() {
  const host = document.querySelector("[data-device-detail]");
  if (!host) return;
  const id = new URLSearchParams(location.search).get("id");
  const device = deviceById(id);
  if (!device) {
    document.title = t("Device not found — TECHSPACE");
    host.innerHTML = `<section class="device-not-found">${renderEmptyState({ icon: "⌕", title: "We couldn’t find that device", description: "The link may be out of date, or the device may have moved. Explore the catalog to find something else.", actionHref: "explore.html", actionLabel: "Explore devices" })}</section>`;
    return;
  }
  document.title = `${device.name} — TECHSPACE`;
  const category = categoryById(device.category);
  const inCollection = getCollection().includes(device.id);
  const favorite = getFavorites().includes(device.id);
  const wished = getWishlist().includes(device.id);
  const note = getNotes()[device.id];
  const related = devices.filter((item) => item.category === device.category && item.id !== device.id).slice(0, 3);
  host.innerHTML = `<nav class="device-detail-crumbs" aria-label="${t("Breadcrumb")}"><a href="index.html">${t("Home")}</a><span aria-hidden="true">/</span><a href="explore.html?category=${encodeURIComponent(device.category)}">${categoryName(category) || t("Devices")}</a><span aria-hidden="true">/</span><span>${device.name}</span></nav>
    <section class="device-detail-hero"><div class="detail-art"><img src="${device.image}" alt="${t("{name} product illustration", { name: `${device.brand} ${device.name}` })}" data-fallback="assets/images/fallback.svg"></div><div class="detail-copy"><p class="eyebrow">${device.brand} · ${categoryName(category) || t("Device")}</p><h1>${device.name}</h1><p class="detail-description">${deviceDescription(device)}</p><div class="detail-subline"><span>${device.model || ""}</span><span>${t("Released {year}", { year: device.releaseYear })}</span></div><p class="detail-price">${formatPrice(device.price)}<small>${t("illustrative demo price")}</small></p><div class="detail-actions"><button class="button ${inCollection ? "button-secondary" : "button-primary"}" type="button" data-action="${inCollection ? "removeCollection" : "collection"}" data-id="${device.id}">${inCollection ? `✓ ${t("Saved · Remove")}` : `＋ ${t("Add to collection")}`}</button><button class="button button-secondary" type="button" data-action="compare" data-id="${device.id}">${t("Add to compare")}</button><button class="button button-secondary" type="button" data-action="favorite" data-id="${device.id}">${favorite ? `♥ ${t("Favorited")}` : `♡ ${t("Favorite")}`}</button><button class="button button-secondary" type="button" data-action="wishlist" data-id="${device.id}">${wished ? `⌑ ${t("Wishlisted")}` : `＋ ${t("Wishlist")}`}</button><button class="button button-secondary" type="button" data-action="note" data-id="${device.id}">${t(note ? "Edit note" : "Add a note")}</button></div></div></section>
    <section class="detail-specs-section"><p class="eyebrow">${t("The details")}</p><h2>${t("Technical specifications")}</h2>${renderSpecGroups(device)}</section>
    ${related.length ? `<section class="related-section"><div class="section-heading"><div><p class="eyebrow">${t("Keep exploring")}</p><h2>${t("Related devices")}</h2></div><a class="text-link" href="explore.html?category=${encodeURIComponent(device.category)}">${t("More {category}", { category: categoryName(category) })} <span aria-hidden="true">↗</span></a></div><div class="device-grid">${related.map((item) => renderDeviceCard(item)).join("")}</div></section>` : ""}`;
}

export function initDevicePage() {
  render();
  window.addEventListener("techspace:storage", render);
}
