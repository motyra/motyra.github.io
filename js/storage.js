const STORAGE_KEY = "techspace-library-v1";

const emptyState = () => ({ collection: [], favorites: [], wishlist: [], comparison: [], notes: {}, theme: "light", language: "en" });

function readState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return emptyState();
    return {
      collection: Array.isArray(parsed.collection) ? [...new Set(parsed.collection.filter((id) => typeof id === "string"))] : [],
      favorites: Array.isArray(parsed.favorites) ? [...new Set(parsed.favorites.filter((id) => typeof id === "string"))] : [],
      wishlist: Array.isArray(parsed.wishlist) ? [...new Set(parsed.wishlist.filter((id) => typeof id === "string"))] : [],
      comparison: Array.isArray(parsed.comparison) ? [...new Set(parsed.comparison.filter((id) => typeof id === "string"))].slice(0, 4) : [],
      notes: parsed.notes && typeof parsed.notes === "object" && !Array.isArray(parsed.notes) ? parsed.notes : {},
      theme: parsed.theme === "dark" ? "dark" : "light",
      language: parsed.language === "uk" ? "uk" : "en"
    };
  } catch (error) {
    console.warn("TECHSPACE could not read saved browser data. Starting with an empty library.", error);
    return emptyState();
  }
}

function writeState(update) {
  try {
    const state = { ...readState(), ...update };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent("techspace:storage", { detail: state }));
    return true;
  } catch (error) {
    console.error("TECHSPACE could not save browser data.", error);
    window.dispatchEvent(new CustomEvent("techspace:storage-error"));
    return false;
  }
}

const list = (key) => [...readState()[key]];
const toggleInList = (key, id) => {
  if (typeof id !== "string" || !id) return false;
  const values = list(key);
  const has = values.includes(id);
  return writeState({ [key]: has ? values.filter((item) => item !== id) : [...values, id] }) ? !has : has;
};

export const getCollection = () => list("collection");
export const addToCollection = (id) => {
  const values = getCollection();
  if (values.includes(id)) return false;
  return writeState({ collection: [...values, id] });
};
export const removeFromCollection = (id) => writeState({ collection: getCollection().filter((item) => item !== id) });
export const getFavorites = () => list("favorites");
export const toggleFavorite = (id) => toggleInList("favorites", id);
export const getWishlist = () => list("wishlist");
export const toggleWishlist = (id) => toggleInList("wishlist", id);
export const getComparison = () => list("comparison");
export function addToComparison(id) {
  const values = getComparison();
  if (values.includes(id)) return { added: false, reason: "duplicate" };
  if (values.length >= 4) return { added: false, reason: "limit" };
  return { added: writeState({ comparison: [...values, id] }), reason: "added" };
}
export const removeFromComparison = (id) => writeState({ comparison: getComparison().filter((item) => item !== id) });
export const clearComparison = () => writeState({ comparison: [] });
export const getNotes = () => ({ ...readState().notes });
export function saveNote(id, text) {
  if (typeof id !== "string" || !id) return false;
  const notes = getNotes();
  const value = String(text ?? "").trim();
  if (value) notes[id] = value;
  else delete notes[id];
  return writeState({ notes });
}
export const getTheme = () => readState().theme;
export const saveTheme = (theme) => writeState({ theme: theme === "dark" ? "dark" : "light" });
export const getLanguage = () => readState().language;
export const saveLanguage = (language) => writeState({ language: language === "uk" ? "uk" : "en" });
