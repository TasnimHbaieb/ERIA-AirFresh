/**
 * Module Favoris — ERIA AirFresh
 * Sauvegarde et synchronisation des produits favoris dans localStorage.
 */

import { announce } from './accessibility.js';

const STORAGE_KEY = 'eria-favorites';

/**
 * Retourne la liste des identifiants favoris enregistrés.
 * @returns {string[]}
 */
export function getFavorites() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * Enregistre la liste des favoris dans localStorage.
 * @param {string[]} ids
 */
function saveFavorites(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Stockage local indisponible.
  }
}

/**
 * Vérifie si un produit fait partie des favoris.
 * @param {string} productId
 * @returns {boolean}
 */
export function isFavorite(productId) {
  return getFavorites().includes(productId);
}

/**
 * Met à jour tous les compteurs et boutons favoris visibles dans la page.
 */
export function syncFavoritesUI() {
  const favorites = getFavorites();

  document.querySelectorAll('[data-favorites-count]').forEach((badge) => {
    badge.textContent = String(favorites.length);
  });

  document.querySelectorAll('[data-favorite-toggle]').forEach((button) => {
    const id = button.getAttribute('data-product-id');
    if (!id) {
      return;
    }

    const active = favorites.includes(id);
    const productName = button.getAttribute('data-product-name') || 'ce produit';

    button.classList.toggle('is-favorited', active);
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute(
      'aria-label',
      active
        ? `Retirer ${productName} des favoris`
        : `Ajouter ${productName} aux favoris`
    );

    const textSlot = button.querySelector('[data-favorite-text]');
    if (textSlot) {
      textSlot.textContent = active ? 'Dans vos favoris' : 'Ajouter aux favoris';
    }
  });
}

/**
 * Ajoute ou retire un produit des favoris, puis notifie l'utilisateur.
 * @param {string} productId
 * @param {string} [productName]
 * @returns {boolean} Nouvel état favori
 */
export function toggleFavorite(productId, productName = 'Produit') {
  const favorites = getFavorites();
  const index = favorites.indexOf(productId);
  let added = false;

  if (index === -1) {
    favorites.push(productId);
    added = true;
  } else {
    favorites.splice(index, 1);
  }

  saveFavorites(favorites);
  syncFavoritesUI();

  announce(
    added
      ? `${productName} ajouté à vos favoris. ${favorites.length} favori(s) enregistré(s).`
      : `${productName} retiré de vos favoris. ${favorites.length} favori(s) enregistré(s).`
  );

  document.dispatchEvent(
    new CustomEvent('eria:favorites-changed', {
      detail: { productId, added, count: favorites.length },
    })
  );

  return added;
}

/**
 * Active la délégation d'événements sur tous les boutons favoris de la page.
 */
export function initFavorites() {
  syncFavoritesUI();

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-favorite-toggle]');
    if (!button) {
      return;
    }

    const productId = button.getAttribute('data-product-id');
    const productName = button.getAttribute('data-product-name') || 'Produit';
    if (productId) {
      toggleFavorite(productId, productName);
    }
  });
}
