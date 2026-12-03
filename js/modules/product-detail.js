/**
 * Module Détail Produit — ERIA AirFresh
 * Affichage dynamique à partir du paramètre `?id=` et suggestions similaires.
 */

import { isFavorite, syncFavoritesUI } from './favorites.js';
import {
  createProductCard,
  createProductPicture,
  formatPrice,
  loadCatalogData,
} from './products.js';

/**
 * Affiche l'état d'erreur propre lorsqu'un identifiant est absent ou introuvable.
 */
function showNotFoundState() {
  const detailView = document.getElementById('product-detail-view');
  const notFoundView = document.getElementById('product-not-found');
  const relatedSection = document.getElementById('related-products-section');

  if (detailView) {
    detailView.remove();
  }
  if (relatedSection) {
    relatedSection.hidden = true;
  }
  if (notFoundView) {
    notFoundView.hidden = false;
  }
  document.title = 'Produit introuvable — ERIA AirFresh';
}

/**
 * Initialise la page `pages/product-detail.html`.
 * @param {string} [basePath='..']
 */
export async function initProductDetail(basePath = '..') {
  const detailView = document.getElementById('product-detail-view');
  if (!detailView) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (!productId) {
    showNotFoundState();
    return;
  }

  let catalog;
  try {
    catalog = await loadCatalogData(basePath);
  } catch (error) {
    console.error(error);
    showNotFoundState();
    return;
  }

  const product = catalog.products.find((item) => item.id === productId);
  if (!product) {
    showNotFoundState();
    return;
  }

  const notFoundView = document.getElementById('product-not-found');
  if (notFoundView) {
    notFoundView.remove();
  }

  document.title = `${product.name} — ERIA AirFresh`;

  const breadcrumbCurrent = document.getElementById('detail-breadcrumb-current');
  const mediaSlot = document.getElementById('detail-media');
  const categoryEl = document.getElementById('detail-category');
  const badgeEl = document.getElementById('detail-badge');
  const titleEl = document.getElementById('detail-title');
  const priceEl = document.getElementById('detail-price');
  const volumeEl = document.getElementById('detail-volume');
  const descriptionEl = document.getElementById('detail-description');
  const notesTopEl = document.getElementById('detail-notes-top');
  const notesHeartEl = document.getElementById('detail-notes-heart');
  const notesBaseEl = document.getElementById('detail-notes-base');
  const specsEl = document.getElementById('detail-specs');
  const favBtn = document.getElementById('detail-favorite-btn');

  if (breadcrumbCurrent) {
    breadcrumbCurrent.textContent = product.name;
  }
  if (mediaSlot) {
    mediaSlot.replaceChildren(
      createProductPicture(product, basePath, {
        sizes: '(max-width: 56rem) 92vw, 44vw',
        eager: true,
        className: 'product-detail__img',
      })
    );
  }
  if (categoryEl) {
    categoryEl.textContent = product.categoryLabel;
  }
  if (badgeEl) {
    badgeEl.hidden = !product.badge;
    badgeEl.textContent = product.badge || '';
  }
  if (titleEl) {
    titleEl.textContent = product.name;
  }
  if (priceEl) {
    priceEl.textContent = formatPrice(product.price);
  }
  if (volumeEl) {
    volumeEl.textContent = `${product.volume} • ${product.duration}`;
  }
  if (descriptionEl) {
    descriptionEl.textContent = product.fullDescription;
  }
  if (notesTopEl) {
    notesTopEl.textContent = product.olfactoryNotes.top.join(', ');
  }
  if (notesHeartEl) {
    notesHeartEl.textContent = product.olfactoryNotes.heart.join(', ');
  }
  if (notesBaseEl) {
    notesBaseEl.textContent = product.olfactoryNotes.base.join(', ');
  }

  if (specsEl && product.specs) {
    const items = Object.entries(product.specs).map(([key, value]) => {
      const row = document.createElement('div');
      row.className = 'specs-list__item';
      const dt = document.createElement('dt');
      dt.textContent = key;
      const dd = document.createElement('dd');
      dd.textContent = value;
      row.append(dt, dd);
      return row;
    });
    specsEl.replaceChildren(...items);
  }

  if (favBtn) {
    favBtn.setAttribute('data-product-id', product.id);
    favBtn.setAttribute('data-product-name', product.name);
    favBtn.setAttribute('aria-pressed', String(isFavorite(product.id)));
  }

  const relatedGrid = document.getElementById('related-products-grid');
  if (relatedGrid) {
    const sameCategory = catalog.products.filter(
      (item) => item.id !== product.id && item.category === product.category
    );
    const fallbackItems = catalog.products.filter(
      (item) => item.id !== product.id && item.category !== product.category
    );
    const suggestions = [...sameCategory, ...fallbackItems].slice(0, 3);
    relatedGrid.replaceChildren(
      ...suggestions.map((item) => createProductCard(item, basePath, '.'))
    );
  }

  detailView.hidden = false;
  syncFavoritesUI();
}
