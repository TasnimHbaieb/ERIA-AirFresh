# Rapport de présentation de l'application — ERIA AirFresh

## 1. Présentation générale

**ERIA AirFresh** est un site vitrine et catalogue interactif consacré aux parfums d'intérieur botaniques (diffuseurs, sprays d'ambiance, bougies végétales et brumes de linge). Développé sans aucun framework externe, il illustre une architecture Front-End modulaire conforme aux standards actuels du Web.

---

## 2. Identité visuelle

- **Palette principale** :
  - Fond clair : Blanc cassé `#FCFAF6` et Beige crème `#F5F0E8`
  - Accents : Vert forêt `#343D32`, Vert sauge `#87917A` (et `#55604A` pour le contraste texte AA), Brun ambré `#8B715D`
  - Texte principal : `#282824`
- **Typographie** (limitée à 2 familles) :
  - `Cormorant Garamond` pour les titres éditoriaux et noms de produits
  - `Plus Jakarta Sans` pour l'interface, les filtres et les textes courants
- **Thèmes clair & sombre** : bascule persistée via `localStorage` (`eria-theme`) et attribut `data-theme="dark"`.

---

## 3. Architecture & choix techniques

- **CSS3 natif** : cascade maîtrisée par `@layer reset, tokens, base, layout, components, pages, utilities;`, design tokens à deux niveaux (fondamentaux puis sémantiques), convention **BEM**, **CSS Nesting** natif, **Flexbox / CSS Grid** et **Container Queries** (`@container product-card` et `@container catalog-toolbar`).
- **JavaScript ES6 natif** : 8 modules autonomes orchestrés par `js/main.js`, consommant `js/data/products.json`.
- **Médias optimisés** : 7 visuels photographiques compressés en deux résolutions (`-400w.jpg`, `-800w.jpg`, `-640w.jpg`, `-1200w.jpg`) avec `<picture>`, `srcset`, `sizes`, `width`/`height`, `loading="lazy"`, complétés par 5 illustrations SVG studio et un sprite SVG local (`assets/icons/sprite.svg`).

---

## 4. Présentation des cinq pages

1. **Accueil (`index.html`)** : section Hero avec visuel d'ambiance et indicateurs clés, 4 cartes catégories, 4 produits populaires (avec repli statique sans JS), 3 avantages de marque, section storytelling et newsletter avec validation.
2. **Catalogue (`pages/products.html`)** : 10 créations chargées depuis `products.json`, recherche dynamique, filtrage par catégorie et par favoris, tri par sélection/prix/nom, compteur de résultats et état vide réinitialisable.
3. **Détail produit (`pages/product-detail.html`)** : lecture dynamique du paramètre `?id=`, grande image, pyramide olfactive (tête, cœur, fond), tableau descriptif `<dl>`, bouton favoris, 3 suggestions similaires et page d'erreur dédiée si l'identifiant est inconnu.
4. **À propos (`pages/about.html`)** : page éditoriale présentant la genèse fictive d'ERIA, une citation manifeste, 3 valeurs piliers et 4 engagements concrets.
5. **Contact (`pages/contact.html`)** : coordonnées fictives et formulaire complet (nom, prénom, e-mail, type de demande, sujet, message, consentement) validé côté client avec gestion du focus et retours `aria-live`.

---

## 5. Captures d'écran réalisées lors des tests

Toutes les captures ci-dessous ont été réalisées sur le serveur HTTP local de test après résolution des anomalies responsive :

### Mode clair — Desktop (`1440×900`)

![Page d'accueil ERIA AirFresh en mode clair desktop](./captures/desktop-home-light.png)

![Catalogue ERIA AirFresh en mode clair desktop](./captures/desktop-products-light.png)

### Mode sombre — Desktop (`1440×900`)

![Page d'accueil ERIA AirFresh en mode sombre desktop](./captures/desktop-home-dark.png)

### Affichage mobile (`375×812`)

![Page d'accueil ERIA AirFresh sur mobile 375 px](./captures/mobile-home-375px.png)

![Menu mobile ouvert sur mobile 375 px](./captures/mobile-menu-open-375px.png)

![Catalogue ERIA AirFresh sur mobile 375 px](./captures/mobile-products-375px.png)

*(Emplacements complémentaires pour captures additionnelles de soutenance : `pages/product-detail.html`, `pages/about.html`, `pages/contact.html`.)*

---

## 6. Vérifications effectuées & checklist WCAG 2.2 AA

### Tests réellement exécutés dans le navigateur automatisé
- **Console & réseau** : `0` erreur console et `0` requête en échec sur `index.html`, `products.html`, `product-detail.html`, `about.html` et `contact.html`.
- **Mode sombre** : bascule `data-theme="dark"` vérifiée (`aria-pressed="true"`).
- **Catalogue & favoris** : chargement des 10 produits JSON, recherche (`"figuier"` → 2 résultats incluant le coffret Herbarium), filtre catégorie (`"Diffuseurs"` → 3 résultats), tri croissant (`28 €` à `89 €`), état vide (`"zzzzz"`), réinitialisation et compteur favoris (`0` → `1`).
- **Détail produit** : affichage de `?id=diff-bois-cedre` avec 1 seul `<h1>` et gestion propre de `?id=invalid-test`.
- **Formulaire de contact** : validation des 7 champs requis avec `aria-invalid="true"`, focus automatique sur le premier champ en erreur, puis message de confirmation accessible à la soumission valide.
- **Responsive `375×812`** : en-tête et bouton menu (`x <= 344 px`) dans le viewport, ouverture/fermeture par clic sur `[data-nav-toggle]` et barre de recherche alignée à `48 px` de hauteur.

### Checklist WCAG 2.2 niveau AA & validations externes

| Critère | Statut | Observation |
| :--- | :--- | :--- |
| HTML5 sémantique (`header`, `nav`, `main`, `section`, `footer`) | Vérifié | Présent sur les 5 pages |
| Lien d'évitement (`.skip-link`) & ordre des titres (`h1` → `h2` → `h3`) | Vérifié | Un seul `<h1>` par page |
| Attributs `aria-expanded`, `aria-pressed`, `aria-invalid`, `aria-live` | Vérifié | Testé en navigateur sur menu, thème, favoris et formulaires |
| Support de `prefers-reduced-motion` | Vérifié (code) | Règles dans `reset.css` et `accessibility.js` |
| Cibles tactiles (`>= 44×44 px` / `2.75rem`) | Vérifié | Boutons `.icon-btn`, `.site-nav__toggle`, `.product-card__favorite` mesurés à `44×44 px` |
| Validateur W3C HTML5 | À exécuter | Non lancé dans cette session |
| Validateur W3C CSS3 | À exécuter | Non lancé dans cette session |
| Audit automatisé Axe DevTools | À exécuter | Non lancé dans cette session |

---

## 7. Difficultés rencontrées et solutions

1. **Débordement de l'en-tête sur écran étroit (`375 px`)** : résolu en masquant les libellés secondaires sous `30–32rem`, en utilisant `display: contents` sur `.site-nav` mobile et une taille fluide `clamp()` sur le titre de marque.
2. **Champ de recherche étiré en colonne flex sur mobile** : résolu en réservant `flex: 1 1 18rem` à la `@container catalog-toolbar (min-width: 48rem)` et en appliquant `flex: none; inline-size: 100%` sur mobile.
3. **Quota atteint lors de la génération d'images IA** : résolu par la création d'illustrations vectorielles SVG cohérentes avec la palette de la marque pour les 5 références restantes.

---

## 8. Conclusion

Le projet **ERIA AirFresh** remplit l'ensemble des objectifs fonctionnels, esthétiques et techniques demandés : une identité sensorielle sobre, un code natif modulaire sans dépendances externes, un comportement vérifié sur desktop et mobile, et une documentation complète prête pour le travail collaboratif sur GitHub et la présentation universitaire.
