import { categories, devices } from "../data.js";
import { renderCategoryCard, renderDeviceCard } from "../components.js";

function render() {
  const categoryGrid = document.querySelector("[data-category-grid]");
  if (categoryGrid) categoryGrid.innerHTML = categories.map(renderCategoryCard).join("");
  const featured = document.querySelector("[data-featured-grid]");
  if (featured) featured.innerHTML = devices.filter((device) => device.featured).slice(0, 3).map((device) => renderDeviceCard(device)).join("");
  const trending = document.querySelector("[data-trending-grid]");
  if (trending) trending.innerHTML = devices.filter((device) => device.trending).slice(0, 3).map((device) => renderDeviceCard(device)).join("");
  const recent = document.querySelector("[data-recent-grid]");
  if (recent) recent.innerHTML = [...devices].sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, 3).map((device) => renderDeviceCard(device)).join("");
}

export function initHomePage() {
  render();
  window.addEventListener("techspace:storage", render);
}
