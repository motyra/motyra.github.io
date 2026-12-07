import { devices, categoryById, deviceById } from "../data.js";
import { getComparison, addToComparison, removeFromComparison, clearComparison } from "../storage.js";
import { ensureModal, formatPrice, renderEmptyState, showToast } from "../components.js";
import { t, categoryName, deviceDescription, comparisonCount } from "../i18n.js";

const labelFor = (key) => ({
  category: "Category", brand: "Brand", model: "Model", releaseYear: "Release year", price: "Demo price",
  processor: "Processor", graphics: "Graphics", ram: "Memory", memory: "Memory", storage: "Storage", display: "Display", refreshRate: "Refresh rate", battery: "Battery", connectivity: "Connectivity", operatingSystem: "Operating system", architecture: "Architecture", vram: "Video memory", memoryType: "Memory type", memoryBus: "Memory bus", interface: "Interface", powerConsumption: "Power", recommendedPsu: "Recommended PSU", outputs: "Display outputs", cores: "Cores", threads: "Threads", baseFrequency: "Base frequency", boostFrequency: "Boost frequency", socket: "Socket", tdp: "TDP", cache: "Cache", memorySupport: "Memory support", cameras: "Cameras", type: "Type", noiseCancellation: "Noise cancellation", batteryLife: "Battery life", audioFeatures: "Audio features", microphone: "Microphone", weight: "Weight", waterResistance: "Water resistance", displaySize: "Display size", resolution: "Resolution", panelType: "Panel type", responseTime: "Response time", opticalDrive: "Optical drive", sensor: "Sensor", sensitivity: "Sensitivity", buttons: "Buttons", features: "Features", layout: "Layout", compatibility: "Compatibility", controls: "Controls", software: "Software", dimensions: "Dimensions", materials: "Materials"
})[key] || key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());

const groupFor = (key) => ({
  processor: "Performance", graphics: "Performance", architecture: "Performance", cores: "Performance", threads: "Performance", baseFrequency: "Performance", boostFrequency: "Performance", cache: "Performance", sensor: "Performance", sensitivity: "Performance",
  ram: "Memory & storage", memory: "Memory & storage", storage: "Memory & storage", vram: "Memory & storage", memoryType: "Memory & storage", memoryBus: "Memory & storage", memorySupport: "Memory & storage",
  display: "Display", displaySize: "Display", resolution: "Display", refreshRate: "Display", panelType: "Display", responseTime: "Display",
  battery: "Power & battery", batteryLife: "Power & battery", tdp: "Power & battery", powerConsumption: "Power & battery", recommendedPsu: "Power & battery",
  connectivity: "Connectivity", interface: "Connectivity", outputs: "Connectivity", socket: "Platform & compatibility", operatingSystem: "Platform & compatibility", compatibility: "Platform & compatibility", audioFeatures: "Audio features", noiseCancellation: "Audio features", microphones: "Audio features"
})[key] || "Features";

function displayValue(device, key) {
  if (key === "category") return categoryName(categoryById(device.category)) || "N/A";
  if (key === "brand") return device.brand || "N/A";
  if (key === "model") return device.model || "N/A";
  if (key === "releaseYear") return device.releaseYear ?? "N/A";
  if (key === "price") return Number.isFinite(device.price) ? `${formatPrice(device.price)} (${t("demo")})` : "N/A";
  return device.specifications?.[key] || "N/A";
}

export function initComparePage() {
  const search = document.querySelector("#compare-search");
  const suggestions = document.querySelector("[data-compare-suggestions]");
  const area = document.querySelector("[data-comparison-area]");
  const count = document.querySelector("[data-compare-count]");

  const selectedDevices = () => getComparison().map(deviceById).filter(Boolean);
  const render = () => {
    const selected = selectedDevices();
    count.textContent = comparisonCount(selected.length);
    if (!selected.length) {
      area.innerHTML = `<div class="comparison-empty">${renderEmptyState({ icon: "⇄", title: "Start a comparison", description: "Search for a device above, or add one from the catalog to see its specifications here.", actionHref: "explore.html", actionLabel: "Explore devices" })}</div>`;
      return;
    }
    const identityKeys = ["category", "brand", "model", "releaseYear", "price"];
    const specKeys = [...new Set(selected.flatMap((device) => Object.keys(device.specifications || {})))];
    const allKeys = [...identityKeys, ...specKeys];
    const groups = new Map();
    for (const key of allKeys) {
      const group = t(identityKeys.includes(key) ? "Device" : groupFor(key));
      groups.set(group, [...(groups.get(group) || []), key]);
    }
    const header = `<tr><th class="spec-heading-cell" scope="col">${t("Specification")}</th>${selected.map((device) => `<th class="comparison-product-cell" scope="col"><button class="remove-compare" type="button" data-action="removeCompare" data-id="${device.id}" aria-label="${t("Remove {name} from comparison", { name: device.name })}">×</button><img src="${device.image}" alt="" data-fallback="assets/images/fallback.svg"><a href="device.html?id=${encodeURIComponent(device.id)}">${device.name}</a><small>${device.brand} · ${categoryName(categoryById(device.category))}</small></th>`).join("")}</tr>`;
    const rows = [...groups.entries()].map(([groupName, keys]) => `<tbody><tr class="comparison-group-row"><th colspan="${selected.length + 1}" scope="colgroup">${groupName}</th></tr>${keys.map((key) => {
      const values = selected.map((device) => String(displayValue(device, key)));
      const distinct = new Set(values.filter((value) => value !== "N/A")).size;
      return `<tr><th class="spec-heading-cell" scope="row">${t(labelFor(key))}</th>${values.map((value) => `<td class="${distinct > 1 && value !== "N/A" ? "different-value" : "same-value"}">${value}</td>`).join("")}</tr>`;
    }).join("")}</tbody>`).join("");
    area.innerHTML = `<div class="comparison-scroll" tabindex="0" aria-label="${t("Scrollable device comparison table")}"><table class="comparison-table"><thead>${header}</thead>${rows}</table></div>`;
  };

  const renderSuggestions = () => {
    const query = search.value.trim().toLowerCase();
    if (!query) { suggestions.hidden = true; suggestions.innerHTML = ""; return; }
    const chosen = new Set(getComparison());
    if (chosen.size >= 4) {
      suggestions.innerHTML = `<div class="search-empty">${t("Comparison is full. Remove a device to add another.")}</div>`;
      suggestions.hidden = false;
      return;
    }
    const found = devices.filter((device) => {
      if (chosen.has(device.id)) return false;
      const searchable = [device.name, device.brand, device.model, categoryName(categoryById(device.category)), deviceDescription(device)].join(" ").toLowerCase();
      return query.split(/\s+/).every((term) => searchable.includes(term));
    }).slice(0, 6);
    suggestions.innerHTML = found.length ? found.map((device) => `<button class="suggestion-option" type="button" data-add-compare="${device.id}"><img src="${device.image}" alt="" data-fallback="assets/images/fallback.svg"><span><strong>${device.name}</strong><small>${device.brand} · ${categoryName(categoryById(device.category))}</small></span></button>`).join("") : `<div class="search-empty">${getComparison().length >= 4 ? t("Comparison is full. Remove a device to add another.") : t("No matching devices found.")}</div>`;
    suggestions.hidden = false;
  };

  search.addEventListener("input", renderSuggestions);
  search.addEventListener("keydown", (event) => { if (event.key === "Escape") suggestions.hidden = true; });
  suggestions.addEventListener("click", (event) => {
    const option = event.target.closest("[data-add-compare]");
    if (!option) return;
    const device = deviceById(option.dataset.addCompare);
    const result = addToComparison(option.dataset.addCompare);
    if (result.added) showToast(t("{name} added to comparison.", { name: device?.name || t("Device") }));
    else showToast(result.reason === "limit" ? t("A comparison can include up to four devices.") : t("That device is already in this comparison."));
    search.value = ""; suggestions.hidden = true; render();
  });
  document.addEventListener("click", (event) => { if (!event.target.closest(".compare-search-wrap")) suggestions.hidden = true; });
  area.addEventListener("click", (event) => {
    const remove = event.target.closest('[data-action="removeCompare"]');
    if (!remove) return;
    const name = deviceById(remove.dataset.id)?.name || t("Device");
    removeFromComparison(remove.dataset.id);
    showToast(t("{name} removed from comparison.", { name }));
    render();
  });
  document.querySelector("[data-clear-comparison]")?.addEventListener("click", () => {
    if (!getComparison().length) return;
    const backdrop = ensureModal();
    const content = backdrop.querySelector("[data-modal-content]");
    content.innerHTML = `<p class="eyebrow">${t("Clear comparison")}</p><h2 id="modal-title">${t("Start with a clean slate?")}</h2><p>${t("Remove all devices from this comparison?")}</p><div class="modal-actions"><button class="button button-secondary button-small" type="button" data-cancel-modal>${t("Keep devices")}</button><button class="button button-primary button-small" type="button" data-confirm-clear>${t("Clear comparison")}</button></div>`;
    backdrop.hidden = false;
    content.querySelector("[data-cancel-modal]").focus();
    content.querySelector("[data-cancel-modal]").addEventListener("click", () => { backdrop.hidden = true; });
    content.querySelector("[data-confirm-clear]").addEventListener("click", () => { clearComparison(); backdrop.hidden = true; showToast(t("Comparison cleared.")); render(); });
  });
  window.addEventListener("techspace:storage", () => { render(); renderSuggestions(); });
  render();
}
