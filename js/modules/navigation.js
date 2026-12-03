/**
 * Module Navigation — ERIA AirFresh
 * Menu mobile accessible (aria-expanded, Escape, fermeture extérieure).
 */

/**
 * Initialise le tiroir de navigation mobile et les contrôles clavier associés.
 */
export function initNavigation() {
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-nav-drawer]');

  if (!toggleBtn || !drawer) {
    return;
  }

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'
    );
    drawer.classList.toggle('is-open', isOpen);
  };

  toggleBtn.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!expanded);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!drawer.classList.contains('is-open')) {
      return;
    }

    const clickedInsideDrawer = drawer.contains(event.target);
    const clickedToggle = toggleBtn.contains(event.target);
    if (!clickedInsideDrawer && !clickedToggle) {
      setOpen(false);
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  const desktopQuery = window.matchMedia('(min-width: 60rem)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) {
      setOpen(false);
    }
  });
}
