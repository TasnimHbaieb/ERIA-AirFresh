/**
 * Module Validation des Formulaires — ERIA AirFresh
 * Validation côté client accessible (ARIA, aria-invalid, aria-live)
 * pour le formulaire de contact et l'inscription à la newsletter.
 */

import { announce } from './accessibility.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Définit ou efface le message d'erreur associé à un champ.
 * @param {HTMLElement} field
 * @param {string} message
 */
function setFieldError(field, message) {
  const errorId = field.getAttribute('aria-describedby');
  const errorEl = errorId ? document.getElementById(errorId) : null;

  if (message) {
    field.setAttribute('aria-invalid', 'true');
    if (errorEl) {
      errorEl.textContent = message;
    }
  } else {
    field.removeAttribute('aria-invalid');
    if (errorEl) {
      errorEl.textContent = '';
    }
  }
}

/**
 * Valide un champ individuel selon ses attributs HTML5 et règles métier.
 * @param {HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement} field
 * @returns {string} Message d'erreur ou chaîne vide si valide.
 */
function validateField(field) {
  if (field.type === 'checkbox') {
    return field.required && !field.checked
      ? 'Veuillez accepter le traitement de votre demande pour continuer.'
      : '';
  }

  const value = field.value.trim();

  if (field.required && !value) {
    return 'Ce champ est obligatoire.';
  }

  if (field.type === 'email' && value && !EMAIL_REGEX.test(value)) {
    return 'Veuillez saisir une adresse e-mail valide (ex. nom@domaine.fr).';
  }

  const minLength = Number(field.getAttribute('minlength') || 0);
  if (minLength > 0 && value.length < minLength) {
    return `Veuillez saisir au moins ${minLength} caractères.`;
  }

  return '';
}

/**
 * Initialise la validation accessible sur le formulaire de contact (`#contact-form`).
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  if (!form || !statusEl) {
    return;
  }

  form.setAttribute('novalidate', '');
  const fields = Array.from(form.querySelectorAll('input, select, textarea'));

  fields.forEach((field) => {
    const eventName = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'blur';
    field.addEventListener(eventName, () => {
      setFieldError(field, validateField(field));
    });

    if (field.type !== 'checkbox' && field.tagName !== 'SELECT') {
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          setFieldError(field, validateField(field));
        }
      });
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;
    let errorCount = 0;

    fields.forEach((field) => {
      const errorMessage = validateField(field);
      setFieldError(field, errorMessage);
      if (errorMessage) {
        errorCount += 1;
        if (!firstInvalid) {
          firstInvalid = field;
        }
      }
    });

    if (firstInvalid) {
      statusEl.className = 'form__status form__status--error';
      statusEl.textContent = `Le formulaire comporte ${errorCount} erreur(s). Veuillez vérifier les champs signalés.`;
      announce(statusEl.textContent, 'assertive');
      firstInvalid.focus();
      return;
    }

    const firstNameInput = form.querySelector('#contact-firstname');
    const firstName = firstNameInput ? firstNameInput.value.trim() : '';

    statusEl.className = 'form__status form__status--success';
    statusEl.textContent = `Merci${firstName ? ` ${firstName}` : ''} ! Votre message a bien été enregistré en démonstration. Notre atelier vous répondra sous 48 h ouvrées.`;
    announce(statusEl.textContent, 'polite');
    form.reset();
    fields.forEach((field) => setFieldError(field, ''));
  });
}

/**
 * Initialise la validation du formulaire newsletter sur l'accueil (`#newsletter-form`).
 */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const statusEl = document.getElementById('newsletter-status');

  if (!form || !emailInput || !statusEl) {
    return;
  }

  form.setAttribute('novalidate', '');

  emailInput.addEventListener('input', () => {
    if (emailInput.getAttribute('aria-invalid') === 'true') {
      setFieldError(emailInput, validateField(emailInput));
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const errorMessage = validateField(emailInput);
    setFieldError(emailInput, errorMessage);

    if (errorMessage) {
      statusEl.className = 'form__status form__status--error';
      statusEl.textContent = errorMessage;
      announce(errorMessage, 'assertive');
      emailInput.focus();
      return;
    }

    const submittedEmail = emailInput.value.trim();
    statusEl.className = 'form__status form__status--success';
    statusEl.textContent = `Inscription confirmée pour ${submittedEmail}. Bienvenue dans les carnets botaniques ERIA.`;
    announce(statusEl.textContent, 'polite');
    form.reset();
    setFieldError(emailInput, '');
  });
}

/**
 * Point d'entrée de validation des formulaires présents sur la page.
 */
export function initForms() {
  initContactForm();
  initNewsletterForm();
}
