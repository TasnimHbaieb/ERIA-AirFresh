/**
 * Module Produits — ERIA AirFresh
 * Chargement du catalogue JSON et génération des cartes produits (BEM).
 */

import { isFavorite, syncFavoritesUI } from './favorites.js';

let cachedData = null;

const priceFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

/**
 * Formate un prix en euros.
 * @param {number} price
 * @returns {string}
 */
export function formatPrice(price) {
  return priceFormatter.format(price);
}

/**
 * Charge le catalogue JSON depuis `js/data/products.json`.
 * @param {string} [basePath='.']
 * @returns {Promise<{brand: string, categories: Array, products: Array}>}
 */
export async function loadCatalogData(basePath = '.') {
  if (cachedData) {
    return cachedData;
  }

  const response = await fetch(`${basePath}/js/data/products.json`);
  if (!response.ok) {
    throw new Error(`Impossible de charger le catalogue (${response.status})`);
  }

  cachedData = await response.json();
  return cachedData;
}

/**
 * Construit un élément `<picture>` adaptatif avec `srcset`, `sizes` et dimensions fixes.
 * @param {object} product
 * @param {string} basePath
 * @param {object} [options]
 * @param {string} [options.sizes]
 * @param {boolean} [options.eager=false]
 * @param {string} [options.className='product-card__image']
 * @returns {HTMLPictureElement}
 */
export function createProductPicture(product, basePath = '.', options = {}) {
  const {
    sizes = '(max-width: 40rem) 92vw, (max-width: 64rem) 45vw, 22rem',
    eager = false,
    className = 'product-card__image',
  } = options;

  const picture = document.createElement('picture');
  const img = document.createElement('img');

  if (product.imageFormat === 'jpg') {
    const source = document.createElement('source');
    source.type = 'image/jpeg';
    source.srcset = `${basePath}/assets/images/${product.image}-400w.jpg 400w, ${basePath}/assets/images/${product.image}-800w.jpg 800w`;
    source.sizes = sizes;
    picture.appendChild(source);
    img.src = `${basePath}/assets/images/${product.image}-800w.jpg`;
  } else {
    img.src = `${basePath}/assets/images/${product.image}.svg`;
  }

  img.alt = product.imageAlt;
  img.width = 800;
  img.height = 800;
  img.className = className;
  img.decoding = 'async';
  if (!eager) {
    img.loading = 'lazy';
  }

  picture.appendChild(img);
  return picture;
}

/**
 * Construit un élément SVG référençant le sprite d'icônes local.
 * @param {string} symbolId
 * @param {string} basePath
 * @returns {SVGSVGElement}
 */
function createSpriteIcon(symbolId, basePath) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `${basePath}/assets/icons/sprite.svg#${symbolId}`);
  svg.appendChild(use);
  return svg;
}

/**
 * Crée une carte produit complète enveloppée dans `.product-card-slot` (Container Query).
 * @param {object} product
 * @param {string} basePath
 * @param {string} detailPathPrefix
 * @returns {HTMLDivElement}
 */
export function createProductCard(product, basePath = '.', detailPathPrefix = 'pages') {
  const slot = document.createElement('div');
  slot.className = 'product-card-slot';

  const article = document.createElement('article');
  article.className = `product-card${product.featured ? ' product-card--featured' : ''}`;

  const detailHref = `${detailPathPrefix}/product-detail.html?id=${encodeURIComponent(product.id)}`;

  const media = document.createElement('div');
  media.className = 'product-card__media';
  media.appendChild(createProductPicture(product, basePath));

  if (product.badge) {
    const badge = document.createElement('span');
    badge.className = 'badge badge--accent product-card__badge';
    badge.textContent = product.badge;
    media.appendChild(badge);
  }

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.className = `product-card__favorite${isFavorite(product.id) ? ' is-favorited' : ''}`;
  favBtn.setAttribute('data-favorite-toggle', '');
  favBtn.setAttribute('data-product-id', product.id);
  favBtn.setAttribute('data-product-name', product.name);
  favBtn.setAttribute('aria-pressed', String(isFavorite(product.id)));
  favBtn.setAttribute('aria-label', `Ajouter ${product.name} aux favoris`);
  favBtn.appendChild(createSpriteIcon('icon-heart', basePath));
  media.appendChild(favBtn);

  const body = document.createElement('div');
  body.className = 'product-card__body';

  const meta = document.createElement('div');
  meta.className = 'product-card__meta';

  const categorySpan = document.createElement('span');
  categorySpan.className = 'product-card__category';
  categorySpan.textContent = product.categoryLabel;

  const volumeSpan = document.createElement('span');
  volumeSpan.textContent = product.volume;

  meta.append(categorySpan, volumeSpan);

  const title = document.createElement('h3');
  title.className = 'product-card__title';
  const titleLink = document.createElement('a');
  titleLink.className = 'product-card__title-link';
  titleLink.href = detailHref;
  titleLink.textContent = product.name;
  title.appendChild(titleLink);

  const desc = document.createElement('p');
  desc.className = 'product-card__description';
  desc.textContent = product.shortDescription;

  const footer = document.createElement('div');
  footer.className = 'product-card__footer';

  const price = document.createElement('span');
  price.className = 'product-card__price';
  price.textContent = formatPrice(product.price);

  const cta = document.createElement('a');
  cta.className = 'btn btn--secondary btn--sm product-card__button';
  cta.href = detailHref;
  cta.textContent = 'Découvrir';

  footer.append(price, cta);
  body.append(meta, title, desc, footer);
  article.append(media, body);
  slot.appendChild(article);

  return slot;
}

/**
 * Hydrate la grille des produits populaires sur la page d'accueil.
 * @param {string} basePath
 */
export async function initFeaturedProducts(basePath = '.') {
  const container = document.querySelector('[data-featured-products]');
  if (!container) {
    return;
  }

  try {
    const data = await loadCatalogData(basePath);
    const featured = data.products.filter((item) => item.featured).slice(0, 4);

    if (!featured.length) {
      return;
    }

    container.replaceChildren(
      ...featured.map((product) => createProductCard(product, basePath, './pages'))
    );
    syncFavoritesUI();
  } catch (error) {
    console.error(error);
  }
}
