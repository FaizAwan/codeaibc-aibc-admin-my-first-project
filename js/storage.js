// ===== Favorites helpers backed by localStorage =====
const STORAGE_KEY = "kidstube_favorites";

function getFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function isFavorite(id) {
  return getFavorites().includes(id);
}

function toggleFavorite(id) {
  let list = getFavorites();
  if (list.includes(id)) {
    list = list.filter(x => x !== id);
  } else {
    list.push(id);
  }
  saveFavorites(list);
  updateFavCount();
  return list.includes(id);
}

function updateFavCount() {
  const el = document.getElementById("favCount");
  if (el) el.textContent = getFavorites().length;
}

function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function setupMenu() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (btn && nav) {
    btn.addEventListener("click", () => nav.classList.toggle("open"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateFavCount();
  setYear();
  setupMenu();
});