/**
 * Point d'entrée JavaScript principal (ES6 Modules) — ERIA AirFresh
 */

import { initRevealObserver } from './modules/accessibility.js';
import { initFavorites } from './modules/favorites.js';
import { initCatalogFilters } from './modules/filters.js';
import { initForms } from './modules/form-validation.js';
import { initNavigation } from './modules/navigation.js';
import { initProductDetail } from './modules/product-detail.js';
import { initFeaturedProducts } from './modules/products.js';
import { initTheme } from './modules/theme.js';

document.addEventListener('DOMContentLoaded', () => {
  const basePath = document.body.dataset.basePath || '.';
  const page = document.body.dataset.page || '';

  initTheme(basePath);
  initNavigation();
  initFavorites();
  initRevealObserver();
  initForms();

  if (page === 'home') {
    initFeaturedProducts(basePath);
  } else if (page === 'products') {
    initCatalogFilters(basePath);
  } else if (page === 'product-detail') {
    initProductDetail(basePath);
  }
});
