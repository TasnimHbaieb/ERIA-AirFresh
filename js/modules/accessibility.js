/**
 * Module Accessibilité — ERIA AirFresh
 * Annonces aria-live et révélation progressive respectant prefers-reduced-motion.
 */

/**
 * Publie un message dans la région aria-live globale.
 * @param {string} message - Texte annoncé aux technologies d'assistance.
 * @param {'polite' | 'assertive'} [priority='polite'] - Niveau d'urgence ARIA.
 */
export function announce(message, priority = 'polite') {
  const region = document.getElementById('live-announcer');
  if (!region || !message) {
    return;
  }

  region.setAttribute('aria-live', priority);
  region.textContent = '';

  window.requestAnimationFrame(() => {
    region.textContent = message;
  });
}

/**
 * Active l'apparition douce des blocs `.reveal` lors du défilement.
 * Désactivé automatiquement si `prefers-reduced-motion: reduce` est actif.
 */
export function initRevealObserver() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) {
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-ready');

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
}
