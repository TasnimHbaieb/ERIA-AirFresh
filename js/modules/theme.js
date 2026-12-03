/**
 * Module Thème — ERIA AirFresh
 * Gestion du mode clair/sombre et persistance via localStorage.
 */

import { announce } from './accessibility.js';

const STORAGE_KEY = 'eria-theme';

/**
 * Détermine le thème initial à partir du stockage local ou des préférences système.
 * @returns {'light' | 'dark'}
 */
function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Stockage indisponible (navigation privée stricte) : repli système.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Applique le thème sur `<html>` et met à jour l'état du bouton.
 * @param {'light' | 'dark'} theme
 * @param {HTMLButtonElement | null} toggleBtn
 * @param {string} basePath
 */
function applyTheme(theme, toggleBtn, basePath) {
  document.documentElement.dataset.theme = theme;

  if (!toggleBtn) {
    return;
  }

  const isDark = theme === 'dark';
  toggleBtn.setAttribute('aria-pressed', String(isDark));
  toggleBtn.setAttribute(
    'aria-label',
    isDark ? 'Activer le mode clair' : 'Activer le mode sombre'
  );

  const labelEl = toggleBtn.querySelector('[data-theme-label]');
  if (labelEl) {
    labelEl.textContent = isDark ? 'Clair' : 'Sombre';
  }

  const iconUse = toggleBtn.querySelector('use');
  if (iconUse) {
    const symbol = isDark ? 'icon-sun' : 'icon-moon';
    iconUse.setAttribute('href', `${basePath}/assets/icons/sprite.svg#${symbol}`);
  }
}

/**
 * Initialise le sélecteur de thème dans l'en-tête.
 * @param {string} basePath
 */
export function initTheme(basePath = '.') {
  const toggleBtn = document.querySelector('[data-theme-toggle]');
  const initialTheme = getInitialTheme();
  applyTheme(initialTheme, toggleBtn, basePath);

  if (!toggleBtn) {
    return;
  }

  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';

    applyTheme(next, toggleBtn, basePath);

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignorer si localStorage est bloqué.
    }

    announce(next === 'dark' ? 'Mode sombre activé.' : 'Mode clair activé.');
  });
}
