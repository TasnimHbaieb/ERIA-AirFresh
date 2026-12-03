/**
 * Module Filtres & Recherche — ERIA AirFresh
 * Recherche dynamique, filtrage par catégorie/favoris, tri et compteur de résultats.
 */

import { announce } from './accessibility.js';
import { getFavorites, syncFavoritesUI } from './favorites.js';
import { createProductCard, loadCatalogData } from './products.js';

/**
 * Normalise une chaîne pour une recherche insensible à la casse et aux accents.
 * @param {string} value
 * @returns {string}
 */
function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Initialise la page catalogue (`pages/products.html`).
 * @param {string} [basePath='..']
 */
export async function initCatalogFilters(basePath = '..') {
  const grid = document.getElementById('catalog-grid');
  const countEl = document.getElementById('catalog-count');
  const emptyEl = document.getElementById('catalog-empty');
  const searchInput = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('catalog-sort');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter-category]'));
  const favoritesFilterBtn = document.querySelector('[data-filter-favorites]');
  const resetButtons = document.querySelectorAll('[data-reset-filters]');

  if (!grid || !countEl || !emptyEl) {
    return;
  }

  let catalog;
  try {
    catalog = await loadCatalogData(basePath);
  } catch (error) {
    console.error(error);
    countEl.textContent = 'Impossible de charger les produits pour le moment.';
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const state = {
    category: params.get('category') || 'all',
    search: params.get('q') || '',
    sort: params.get('sort') || 'featured',
    onlyFavorites: params.get('favorites') === '1',
  };

  if (searchInput && state.search) {
    searchInput.value = state.search;
  }
  if (sortSelect) {
    sortSelect.value = state.sort;
  }

  const updateControlsUI = () => {
    filterButtons.forEach((btn) => {
      const cat = btn.getAttribute('data-filter-category');
      const isSelected = !state.onlyFavorites && cat === state.category;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (favoritesFilterBtn) {
      favoritesFilterBtn.classList.toggle('is-active', state.onlyFavorites);
      favoritesFilterBtn.setAttribute('aria-pressed', String(state.onlyFavorites));
    }
  };

  const syncUrlParams = () => {
    const nextParams = new URLSearchParams();
    if (state.category !== 'all') {
      nextParams.set('category', state.category);
    }
    if (state.search.trim()) {
      nextParams.set('q', state.search.trim());
    }
    if (state.sort !== 'featured') {
      nextParams.set('sort', state.sort);
    }
    if (state.onlyFavorites) {
      nextParams.set('favorites', '1');
    }

    const query = nextParams.toString();
    const newUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
  };

  const render = (shouldAnnounce = false) => {
    const query = normalizeText(state.search);
    const favoriteIds = getFavorites();

    const filtered = catalog.products.filter((product) => {
      if (state.onlyFavorites && !favoriteIds.includes(product.id)) {
        return false;
      }

      if (!state.onlyFavorites && state.category !== 'all' && product.category !== state.category) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = normalizeText(
        `${product.name} ${product.categoryLabel} ${product.shortDescription} ${product.fullDescription}`
      );
      return haystack.includes(query);
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (state.sort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-asc':
          return a.name.localeCompare(b.name, 'fr');
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });

    const countText =
      sorted.length === 0
        ? 'Aucun produit trouvé'
        : sorted.length === 1
          ? '1 produit affiché'
          : `${sorted.length} produits affichés`;

    countEl.textContent = countText;
    grid.hidden = sorted.length === 0;
    emptyEl.hidden = sorted.length > 0;

    if (sorted.length > 0) {
      grid.replaceChildren(
        ...sorted.map((product) => createProductCard(product, basePath, '.'))
      );
      syncFavoritesUI();
    } else {
      grid.replaceChildren();
    }

    syncUrlParams();
    updateControlsUI();

    if (shouldAnnounce) {
      announce(countText);
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      state.search = event.target.value;
      render(false);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.onlyFavorites = false;
      state.category = btn.getAttribute('data-filter-category') || 'all';
      render(true);
    });
  });

  if (favoritesFilterBtn) {
    favoritesFilterBtn.addEventListener('click', () => {
      state.onlyFavorites = !state.onlyFavorites;
      if (state.onlyFavorites) {
        state.category = 'all';
      }
      render(true);
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (event) => {
      state.sort = event.target.value;
      render(true);
    });
  }

  resetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = 'all';
      state.search = '';
      state.sort = 'featured';
      state.onlyFavorites = false;
      if (searchInput) {
        searchInput.value = '';
      }
      if (sortSelect) {
        sortSelect.value = 'featured';
      }
      render(true);
    });
  });

  document.addEventListener('eria:favorites-changed', () => {
    if (state.onlyFavorites) {
      render(false);
    }
  });

  render(false);
}
