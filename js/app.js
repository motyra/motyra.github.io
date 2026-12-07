import { deviceById } from "./data.js";
import { addToCollection, removeFromCollection, toggleFavorite, toggleWishlist, addToComparison, saveNote, getNotes } from "./storage.js";
import { ensureModal, showToast } from "./components.js";
import { setupNavigation, refreshNavigationBadges } from "./navigation.js";
import { setupTheme } from "./theme.js";
import { setupLanguage, t } from "./i18n.js";
import { setupGlobalSearch } from "./search.js";
import { initHomePage } from "./pages/home.js";
import { initExplorePage } from "./pages/explore.js";
import { initComparePage } from "./pages/compare.js";
import { initCollectionPage } from "./pages/collection.js";
import { initDevicePage } from "./pages/device.js";

function openNoteEditor(device) {
  const backdrop = ensureModal();
  const content = backdrop.querySelector("[data-modal-content]");
  const currentNote = getNotes()[device.id] || "";
  content.innerHTML = `<p class="eyebrow">${t("Your personal note")}</p><h2 id="modal-title">${t("A thought about {name}", { name: device.name })}</h2><p>${t("Keep a reminder, setup detail or something you want to remember.")}</p><label class="sr-only" for="device-note-input">${t("Your personal note")}</label><textarea id="device-note-input" maxlength="600" placeholder="${t("Write a note…")}"></textarea><div class="modal-actions"><button class="button button-secondary button-small" type="button" data-cancel-modal>${t("Cancel")}</button><button class="button button-primary button-small" type="button" data-save-note>${t("Save note")}</button></div>`;
  const textarea = content.querySelector("textarea");
  textarea.value = currentNote;
  backdrop.hidden = false;
  textarea.focus();
  content.querySelector("[data-cancel-modal]").addEventListener("click", () => { backdrop.hidden = true; });
  content.querySelector("[data-save-note]").addEventListener("click", () => {
    saveNote(device.id, textarea.value);
    backdrop.hidden = true;
    showToast(t("Your note was saved."));
  });
  textarea.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") content.querySelector("[data-save-note]").click();
  });
}

function handleAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  const device = deviceById(id);
  if (!device) return;
  if (action === "collection") {
    if (addToCollection(id)) showToast(t("{name} added to your collection.", { name: device.name }));
    else showToast(t("{name} is already in your collection.", { name: device.name }));
  } else if (action === "removeCollection") {
    removeFromCollection(id);
    showToast(t("{name} removed from your collection.", { name: device.name }));
  } else if (action === "favorite") {
    const isFavorite = toggleFavorite(id);
    showToast(t(isFavorite ? "{name} added to favorites." : "{name} removed from favorites.", { name: device.name }));
  } else if (action === "wishlist") {
    const isWished = toggleWishlist(id);
    showToast(t(isWished ? "{name} added to your wishlist." : "{name} removed from your wishlist.", { name: device.name }));
  } else if (action === "compare") {
    const result = addToComparison(id);
    if (result.added) showToast(t("{name} added to comparison.", { name: device.name }));
    else showToast(result.reason === "limit" ? t("A comparison can include up to four devices.") : t("{name} is already in comparison.", { name: device.name }));
  } else if (action === "note") {
    openNoteEditor(device);
  }
}

function setupModalDismissal() {
  document.addEventListener("keydown", (event) => {
    const backdrop = document.querySelector("[data-modal-backdrop]");
    if (event.key === "Escape" && backdrop && !backdrop.hidden) backdrop.hidden = true;
  });
  document.addEventListener("click", (event) => {
    const backdrop = event.target.closest("[data-modal-backdrop]");
    if (backdrop && event.target === backdrop) backdrop.hidden = true;
  });
}

function setupImageFallbacks() {
  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.dataset.fallback || image.dataset.usedFallback) return;
    image.dataset.usedFallback = "true";
    image.src = image.dataset.fallback;
  }, true);
}

const pageInitializers = { home: initHomePage, explore: initExplorePage, compare: initComparePage, collection: initCollectionPage, device: initDevicePage };
const page = document.body.dataset.page || "home";
setupNavigation(page);
setupLanguage();
setupTheme();
setupGlobalSearch();
setupModalDismissal();
setupImageFallbacks();
document.addEventListener("click", handleAction);
window.addEventListener("techspace:storage", refreshNavigationBadges);
window.addEventListener("storage", () => window.dispatchEvent(new Event("techspace:storage")));
window.addEventListener("techspace:storage-error", () => showToast(t("Your browser couldn’t save that change.")));
pageInitializers[page]?.();
