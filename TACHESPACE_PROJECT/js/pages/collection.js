import { categories, deviceById } from "../data.js";
import { getCollection, getFavorites, getWishlist } from "../storage.js";
import { renderDeviceCard, renderEmptyState } from "../components.js";
import { t, categoryName, deviceDescription } from "../i18n.js";

export function initCollectionPage() {
  const grid = document.querySelector("[data-collection-grid]");
  const empty = document.querySelector("[data-collection-empty]");
  const search = document.querySelector("#collection-search");
  const category = document.querySelector("#collection-category");
  let view = "collection";
  category.innerHTML = `<option value="all">${t("All categories")}</option>${categories.map((item) => `<option value="${item.id}">${categoryName(item)}</option>`).join("")}`;

  const idsForView = () => view === "favorites" ? getFavorites() : view === "wishlist" ? getWishlist() : getCollection();
  const render = () => {
    const saved = getCollection();
    const favorite = getFavorites();
    const wished = getWishlist();
    document.querySelector("[data-collection-count]").textContent = String(saved.length);
    document.querySelector('[data-tab-count="collection"]').textContent = String(saved.length);
    document.querySelector('[data-tab-count="favorites"]').textContent = String(favorite.length);
    document.querySelector('[data-tab-count="wishlist"]').textContent = String(wished.length);
    const query = search.value.trim().toLowerCase();
    const matched = idsForView().map(deviceById).filter(Boolean).filter((device) => {
      const matchesCategory = category.value === "all" || device.category === category.value;
      const matchesText = !query || [device.name, device.brand, device.model, deviceDescription(device), ...Object.values(device.specifications || {})].join(" ").toLowerCase().includes(query);
      return matchesCategory && matchesText;
    });
    grid.innerHTML = matched.map((device) => renderDeviceCard(device, { showNotes: true })).join("");
    const emptyTitle = query || category.value !== "all" ? "No devices match those filters" : view === "favorites" ? "No favorites yet" : view === "wishlist" ? "Your wishlist is clear" : "Your library starts here";
    const emptyDescription = query || category.value !== "all" ? "Try a different search or category." : view === "favorites" ? "Tap the heart on a device to keep it close." : view === "wishlist" ? "Save the devices you’re still thinking about." : "Save devices you own, use or simply want to remember.";
    empty.innerHTML = matched.length ? "" : renderEmptyState({ icon: view === "favorites" ? "♡" : view === "wishlist" ? "⌑" : "＋", title: emptyTitle, description: emptyDescription, actionHref: "explore.html", actionLabel: "Explore devices" });
    document.querySelectorAll("[data-collection-view]").forEach((tab) => {
      const active = tab.dataset.collectionView === view;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  };

  document.querySelector("[data-collection-view]")?.parentElement.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-collection-view]");
    if (!tab) return;
    view = tab.dataset.collectionView;
    render();
  });
  search.addEventListener("input", render);
  category.addEventListener("change", render);
  window.addEventListener("techspace:storage", render);
  render();
}
