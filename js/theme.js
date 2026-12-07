import { getTheme, saveTheme } from "./storage.js";
import { t } from "./i18n.js";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;
  const dark = theme === "dark";
  button.setAttribute("aria-label", dark ? t("Switch to light mode") : t("Switch to dark mode"));
  button.title = dark ? t("Switch to light mode") : t("Switch to dark mode");
  const svg = button.querySelector("svg");
  if (svg) svg.innerHTML = dark
    ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
    : '<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.3 8.3 0 1 0 20.2 15.1Z"/>';
}

export function setupTheme() {
  applyTheme(getTheme());
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    saveTheme(theme);
  });
  window.addEventListener("techspace:language", () => applyTheme(getTheme()));
}
