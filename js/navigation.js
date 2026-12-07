import { renderNavigation, renderFooter } from "./components.js";
import { getComparison } from "./storage.js";
import { t } from "./i18n.js";

export function setupNavigation(page) {
  const navHost = document.querySelector("[data-nav]");
  if (navHost) navHost.innerHTML = renderNavigation(page);
  document.querySelectorAll("[data-footer]").forEach((footer) => { footer.innerHTML = renderFooter(); });
  refreshNavigationBadges();

  document.querySelector("[data-menu-toggle]")?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    const links = document.querySelector("[data-nav-links]");
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    button.setAttribute("aria-label", t(isOpen ? "Open navigation menu" : "Close navigation menu"));
    links?.classList.toggle("is-open", !isOpen);
  });
  window.addEventListener("techspace:language", () => {
    const button = document.querySelector("[data-menu-toggle]");
    if (!button) return;
    button.setAttribute("aria-label", t(button.getAttribute("aria-expanded") === "true" ? "Close navigation menu" : "Open navigation menu"));
  });
}

export function refreshNavigationBadges() {
  const badge = document.querySelector("[data-compare-badge]");
  if (!badge) return;
  const count = getComparison().length;
  badge.textContent = String(count);
  badge.hidden = count === 0;
}
