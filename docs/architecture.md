# Architecture technique — ERIA AirFresh

## 1. Principes directeurs

L'architecture d'**ERIA AirFresh** repose sur la séparation stricte des responsabilités (structure HTML5, présentation CSS3 modulaire, comportement JavaScript ES6, données JSON) et le principe d'**amélioration progressive** (*progressive enhancement*).

---

## 2. Architecture CSS (`css/`)

### 2.1 Ordre des couches `@layer`

Déclaré en tête de [css/main.css](../css/main.css) :

```css
@layer reset, tokens, base, layout, components, pages, utilities;
```

Cet ordre garantit qu'aucune règle utilitaire ou composant n'entre en conflit imprévu avec le reset ou la base typographique, sans recourir à `!important` (hormis `.visually-hidden` dans `utilities`).

### 2.2 Design Tokens à deux niveaux (`css/abstracts/tokens.css`)

1. **Niveau 1 — Tokens fondamentaux** : valeurs brutes indépendantes du contexte (`--palette-cream-100`, `--palette-sage-400`, `--palette-forest-800`, `--space-1` à `--space-24`, `--radius-*`, `--shadow-*`).
2. **Niveau 2 — Tokens sémantiques** : alias utilisés par les composants (`--color-background`, `--color-surface`, `--color-text-primary`, `--button-background`, `--card-background`, etc.), surchargés sous `:root[data-theme='dark']`.

### 2.3 Convention BEM & CSS Nesting natif

Chaque composant suit le nommage **Bloc__Élément--Modificateur** (ex. `.product-card`, `.product-card__media`, `.product-card--featured`). Le CSS Nesting natif est utilisé sur 1 à 2 niveaux maximum avec sélecteurs composés explicites (`&:hover`, `&.btn--primary`) pour une compatibilité directe avec les navigateurs modernes sans préprocesseur.

### 2.4 Container Queries (`@container`)

Deux Container Queries véritables sont implémentées :

1. **Cartes produits (`css/components/product-card.css`)** : `.product-card-slot` définit `container-type: inline-size; container-name: product-card;`. Lorsque sa largeur atteint `28rem` (`448px`), `@container product-card (min-width: 28rem)` bascule automatiquement la carte d'une disposition verticale en grille horizontale à deux colonnes (`grid-template-columns: minmax(11.5rem, 40%) 1fr`).
2. **Barre d'outils du catalogue (`css/pages/products.css`)** : `.toolbar-container` définit `container-type: inline-size; container-name: catalog-toolbar;`. À partir de `48rem`, `@container catalog-toolbar (min-width: 48rem)` aligne la barre de recherche et les puces de catégories côte à côte.

---

## 3. Architecture JavaScript (`js/`)

Tous les scripts utilisent les **ES Modules natifs** à partir du point d'entrée unique `js/main.js`, qui détecte la page active via `document.body.dataset.page` et le chemin relatif via `document.body.dataset.basePath`.

| Module | Responsabilité | Dépendances |
| :--- | :--- | :--- |
| `accessibility.js` | Annonces `aria-live` (`announce`) et `IntersectionObserver` `.reveal` | — |
| `theme.js` | Lecture/écriture du thème clair/sombre dans `localStorage` | `accessibility.js` |
| `navigation.js` | Ouverture/fermeture du menu mobile, gestion `Escape` et redimensionnement | — |
| `favorites.js` | Persistance des favoris dans `localStorage` et synchronisation UI | `accessibility.js` |
| `products.js` | Chargement `products.json`, `<picture>` adaptatifs, rendu des cartes BEM | `favorites.js` |
| `filters.js` | Recherche insensible aux accents, filtres catégories/favoris, tri, URL sync | `accessibility.js`, `favorites.js`, `products.js` |
| `product-detail.js` | Lecture `?id=`, affichage fiche complète, suggestions et état introuvable | `favorites.js`, `products.js` |
| `form-validation.js` | Validation accessible des formulaires contact et newsletter | `accessibility.js` |

---

## 4. Flux de données & gestion des erreurs

- **Source unique de vérité** : `js/data/products.json` centralise les 4 catégories et les 10 fiches produits.
- **Repli sans JavaScript** : `index.html` et `pages/products.html` embarquent des cartes HTML statiques de base, et les formulaires conservent leurs attributs natifs HTML5 (`required`, `type="email"`, `minlength`).
- **Résilience** : les appels `localStorage` sont encapsulés dans des blocs `try/catch` et `product-detail.js` gère proprement tout `?id=` absent ou inconnu.
