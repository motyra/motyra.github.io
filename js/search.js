import { devices, categoryById } from "./data.js";
import { t, categoryName, deviceDescription } from "./i18n.js";

function matches(device, query) {
  const category = categoryName(categoryById(device.category));
  const searchable = [device.name, device.brand, device.model, category, device.description, deviceDescription(device), ...Object.values(device.specifications || {})].join(" ").toLowerCase();
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return terms.every((term) => searchable.includes(term));
}

function resultMarkup(device) {
  return `<a class="search-result" href="device.html?id=${encodeURIComponent(device.id)}"><img src="${device.image}" alt="" data-fallback="assets/images/fallback.svg"><span class="search-result-copy"><strong>${device.name}</strong><small>${device.brand} · ${categoryName(categoryById(device.category))}</small></span><span class="search-result-arrow" aria-hidden="true">↗</span></a>`;
}

export function setupGlobalSearch() {
  const overlay = document.querySelector("[data-search-overlay]");
  const input = document.querySelector("#global-search-input");
  const results = document.querySelector("[data-global-search-results]");
  if (!overlay || !input || !results) return;
  const close = () => { overlay.hidden = true; document.body.classList.remove("search-open"); };
  const open = () => { overlay.hidden = false; document.body.classList.add("search-open"); input.value = ""; render(); window.setTimeout(() => input.focus(), 0); };
  const render = () => {
    const query = input.value.trim();
    const found = query ? devices.filter((device) => matches(device, query)).slice(0, 8) : devices.filter((device) => device.featured).slice(0, 5);
    results.innerHTML = found.length ? found.map(resultMarkup).join("") : `<div class="search-empty">${t("No devices found. Try a different name, brand or category.")}</div>`;
  };
  document.querySelector("[data-open-search]")?.addEventListener("click", open);
  document.querySelector("[data-close-search]")?.addEventListener("click", close);
  overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
  input.addEventListener("input", render);
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const inFormField = target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
    if (event.key === "Escape" && !overlay.hidden) close();
    else if (!inFormField && (event.key === "/" || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k"))) { event.preventDefault(); open(); }
  });
  render();
}
