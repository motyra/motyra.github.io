import { categories, devices, categoryById } from "../data.js";
import { renderDeviceCard, renderEmptyState } from "../components.js";
import { t, categoryName, deviceDescription, deviceCount } from "../i18n.js";

const PAGE_SIZE = 12;
const byId = (id) => document.getElementById(id);

function matchesSearch(device, query) {
  if (!query) return true;
  const category = categoryName(categoryById(device.category));
  return [device.name, device.brand, device.model, category, device.description, deviceDescription(device), ...Object.values(device.specifications || {})].join(" ").toLowerCase().includes(query.toLowerCase());
}

export function initExplorePage() {
  const categorySelect = byId("category-filter");
  const brandSelect = byId("brand-filter");
  const yearSelect = byId("year-filter");
  const priceRange = byId("price-filter");
  const priceOutput = document.querySelector("[data-price-output]");
  const sortSelect = byId("sort-filter");
  const searchInput = byId("catalog-search");
  const catalog = document.querySelector("[data-catalog-grid]");
  const empty = document.querySelector("[data-empty-results]");
  const count = document.querySelector("[data-result-count]");
  const showMoreWrap = document.querySelector("[data-show-more-wrap]");
  const pills = document.querySelector("[data-category-pills]");
  const params = new URLSearchParams(location.search);
  let visibleCount = PAGE_SIZE;

  categorySelect.innerHTML = `<option value="all">${t("All categories")}</option>${categories.map((category) => `<option value="${category.id}">${categoryName(category)}</option>`).join("")}`;
  categorySelect.value = categories.some((category) => category.id === params.get("category")) ? params.get("category") : "all";
  const brands = [...new Set(devices.map((device) => device.brand))].sort((a, b) => a.localeCompare(b));
  brandSelect.innerHTML = `<option value="all">${t("All brands")}</option>${brands.map((brand) => `<option value="${brand}">${brand}</option>`).join("")}`;
  const years = [...new Set(devices.map((device) => device.releaseYear))].sort((a, b) => b - a);
  yearSelect.innerHTML = `<option value="all">${t("Any year")}</option>${years.map((year) => `<option value="${year}">${year}</option>`).join("")}`;
  if (["featured", "name-asc", "name-desc", "price-asc", "price-desc", "newest"].includes(params.get("sort"))) sortSelect.value = params.get("sort");

  const renderPills = () => {
    const active = categorySelect.value;
    pills.innerHTML = `<button class="category-pill${active === "all" ? " is-active" : ""}" type="button" data-category-pill="all">${t("All devices")}</button>${categories.map((category) => `<button class="category-pill${active === category.id ? " is-active" : ""}" type="button" data-category-pill="${category.id}">${categoryName(category)}</button>`).join("")}`;
  };

  const render = () => {
    const ceiling = Number(priceRange.value);
    priceOutput.value = ceiling >= Number(priceRange.max) ? t("Any") : `${new Intl.NumberFormat(document.documentElement.lang === "uk" ? "uk-UA" : "en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(ceiling)}`;
    let result = devices.filter((device) => {
      const priceMatch = !Number.isFinite(device.price) || device.price <= ceiling || ceiling >= Number(priceRange.max);
      return (categorySelect.value === "all" || device.category === categorySelect.value)
        && (brandSelect.value === "all" || device.brand === brandSelect.value)
        && (yearSelect.value === "all" || device.releaseYear === Number(yearSelect.value))
        && priceMatch && matchesSearch(device, searchInput.value.trim());
    });
    const sort = sortSelect.value;
    if (sort === "name-asc") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "name-desc") result.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "price-asc") result.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-desc") result.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
    if (sort === "newest") result.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    if (sort === "featured") result.sort((a, b) => Number(b.featured) - Number(a.featured) || b.addedAt.localeCompare(a.addedAt));
    count.textContent = deviceCount(result.length);
    catalog.innerHTML = result.slice(0, visibleCount).map((device) => renderDeviceCard(device)).join("");
    empty.innerHTML = result.length ? "" : renderEmptyState({ icon: "⌕", title: "No devices match those filters", description: "Try adjusting your search or clearing one of the filters.", actionHref: "explore.html", actionLabel: "Reset catalog" });
    showMoreWrap.hidden = result.length <= visibleCount;
    renderPills();
  };

  [categorySelect, brandSelect, yearSelect, priceRange, sortSelect].forEach((control) => control.addEventListener("input", () => { visibleCount = PAGE_SIZE; render(); }));
  [categorySelect, brandSelect, yearSelect, sortSelect].forEach((control) => control.addEventListener("change", () => { visibleCount = PAGE_SIZE; render(); }));
  searchInput.addEventListener("input", () => { visibleCount = PAGE_SIZE; render(); });
  pills.addEventListener("click", (event) => {
    const pill = event.target.closest("[data-category-pill]");
    if (!pill) return;
    categorySelect.value = pill.dataset.categoryPill;
    visibleCount = PAGE_SIZE;
    render();
  });
  document.querySelector("[data-clear-filters]")?.addEventListener("click", () => {
    categorySelect.value = "all"; brandSelect.value = "all"; yearSelect.value = "all"; priceRange.value = priceRange.max; sortSelect.value = "featured"; searchInput.value = ""; visibleCount = PAGE_SIZE; render();
  });
  document.querySelector("[data-show-more]")?.addEventListener("click", () => { visibleCount += PAGE_SIZE; render(); });
  window.addEventListener("techspace:storage", render);
  render();
}
