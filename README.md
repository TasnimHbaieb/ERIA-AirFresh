# ERIA AirFresh — Site vitrine & catalogue botanique

**ERIA AirFresh** est un projet universitaire d'intégration Web présentant une marque fictive spécialisée dans les parfums d'intérieur, diffuseurs par capillarité et ultrasoniques, sprays d'ambiance, bougies botaniques et brumes de linge.

Le projet est conçu sans aucun framework CSS ni JavaScript, avec une architecture modulaire basée sur HTML5 sémantique, CSS3 natif (`@layer`, design tokens sur deux niveaux, BEM, CSS Nesting, Container Queries, Grid/Flexbox) et JavaScript ES6 natif (ES Modules).

---

## Fonctionnalités principales

- **5 pages HTML5 sémantiques** : Accueil (`index.html`), Catalogue (`pages/products.html`), Détail produit (`pages/product-detail.html`), À propos (`pages/about.html`) et Contact (`pages/contact.html`).
- **Catalogue dynamique alimenté par JSON** (`js/data/products.json`) : 10 créations fictives réparties en 4 catégories.
- **Recherche, filtrage & tri en temps réel** : recherche insensible aux accents, filtres par catégorie, filtre « Mes favoris », tri par sélection/prix/nom et état vide géré.
- **Fiche produit dynamique par URL** (`?id=...`) : pyramide olfactive (tête, cœur, fond), caractéristiques techniques, suggestions similaires et gestion propre d'un identifiant invalide.
- **Système de favoris persistant** via `localStorage` avec compteur synchronisé dans l'en-tête.
- **Mode clair / sombre persistant** (`data-theme`) avec script anti-flash au chargement.
- **Validation de formulaires accessible côté client** (formulaire de contact + newsletter) avec `aria-invalid`, `aria-describedby` et messages `aria-live`.
- **Repli sans JavaScript** : navigation, contenus éditoriaux, cartes principales et validation HTML5 native restent accessibles sans JS.

---

## Technologies & contraintes respectées

- **HTML5** sémantique (sans frameworks ni générateurs)
- **CSS3 natif** : `@layer`, variables CSS à deux niveaux, convention BEM, CSS Nesting natif, `@container` queries, Flexbox & CSS Grid, `clamp()`, `minmax()`
- **JavaScript ES6 natif** avec `import` / `export` (aucun jQuery, React, Vue ou Angular)
- **JSON** pour la couche de données
- **Ressources externes limitées** : uniquement les polices Google Fonts (`Cormorant Garamond` et `Plus Jakarta Sans`) ; toutes les icônes (sprite SVG) et images sont hébergées localement.

---

## Structure du projet

```text
ERIA-AirFresh/
├── index.html
├── pages/
│   ├── products.html
│   ├── product-detail.html
│   ├── about.html
│   └── contact.html
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── css/
│   ├── main.css
│   ├── abstracts/
│   │   ├── tokens.css
│   │   └── utilities.css
│   ├── base/
│   │   ├── reset.css
│   │   ├── typography.css
│   │   └── global.css
│   ├── components/
│   │   ├── buttons.css
│   │   ├── badges.css
│   │   ├── header.css
│   │   ├── footer.css
│   │   ├── product-card.css
│   │   └── forms.css
│   ├── layouts/
│   │   ├── containers.css
│   │   ├── grids.css
│   │   └── navigation.css
│   └── pages/
│       ├── home.css
│       ├── products.css
│       ├── product-detail.css
│       ├── about.css
│       └── contact.css
├── js/
│   ├── main.js
│   ├── data/
│   │   └── products.json
│   └── modules/
│       ├── accessibility.js
│       ├── favorites.js
│       ├── filters.js
│       ├── form-validation.js
│       ├── navigation.js
│       ├── product-detail.js
│       ├── products.js
│       └── theme.js
├── docs/
│   ├── cahier-des-charges.md
│   ├── architecture.md
│   ├── guide-installation.md
│   ├── rapport-integration-ia.md
│   ├── rapport-presentation.md
│   ├── captures/
│   └── maquettes/
│       └── wireframes.md
├── .gitignore
└── README.md
```

---

## Installation & lancement local

Les modules ES6 (`type="module"`) et `fetch()` vers `products.json` nécessitent un serveur HTTP local (le protocole `file://` bloque les modules ES pour des raisons de sécurité CORS).

### Option 1 — Python 3 (recommandé)

```bash
cd ERIA-AirFresh
python -m http.server 8080
```

Ouvrir ensuite [http://127.0.0.1:8080/index.html](http://127.0.0.1:8080/index.html).

### Option 2 — Extension VS Code *Live Server*

1. Ouvrir le dossier `ERIA-AirFresh` dans VS Code.
2. Clic droit sur `index.html` → **Open with Live Server**.

---

## Workflow Git collaboratif (équipe de 3 à 4 membres)

Pour un travail authentique en équipe, chaque membre doit utiliser son propre compte GitHub et travailler sur des branches dédiées.

### Initialisation (à exécuter par le référent du dépôt)

```bash
git init -b main
git add .
git commit -m "chore: initialise l'architecture de base ERIA AirFresh"
git checkout -b develop
```

### Branches recommandées

- `main` : version stable prête pour la démonstration / livraison
- `develop` : branche d'intégration de l'équipe
- `feature/design-system` : tokens, couches `@layer`, composants BEM
- `feature/home-page` : page d'accueil et storytelling
- `feature/product-catalog` : données JSON, filtres, recherche et tri
- `feature/product-details` : page de détail dynamique et favoris
- `feature/contact-page` : formulaire accessible et validation JS
- `feature/accessibility` : audit WCAG 2.2 AA, contrastes et navigation clavier

### Cycle de contribution par membre

```bash
git checkout develop
git pull origin develop
git checkout -b feature/ma-fonctionnalite
# ... développements et tests locaux ...
git add <fichiers>
git commit -m "feat(catalogue): ajoute le filtrage par catégorie"
git push -u origin feature/ma-fonctionnalite
```

Ouvrir ensuite une **Pull Request** vers `develop`, avec relecture croisée par au moins un autre membre de l'équipe avant fusion.

---

## Équipe (à compléter)

| Membre | Compte GitHub | Rôle principal |
| :--- | :--- | :--- |
| Membre 1 | `@pseudo-github-1` | Design System CSS & Page d'accueil |
| Membre 2 | `@pseudo-github-2` | Catalogue JSON, filtres & favoris |
| Membre 3 | `@pseudo-github-3` | Fiche produit, À propos & médias |
| Membre 4 | `@pseudo-github-4` | Contact, accessibilité WCAG & documentation |
