// src/utils/favorites.js
const KEY = "travelsnap_favorites";

export function getFavorites() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { places: [], foods: [] };
  } catch {
    return { places: [], foods: [] };
  }
}

export function isFavorited(type, id) {
  const fav = getFavorites();
  return fav[type]?.includes(Number(id));
}

export function toggleFavorite(type, id) {
  const fav = getFavorites();
  const list = new Set(fav[type] || []);
  const numId = Number(id);
  if (list.has(numId)) list.delete(numId);
  else list.add(numId);
  fav[type] = Array.from(list);
  localStorage.setItem(KEY, JSON.stringify(fav));
  return fav[type];
}
