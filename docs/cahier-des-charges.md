# Cahier des Charges — Projet ERIA AirFresh

## 1. Présentation générale

- **Nom du projet** : ERIA AirFresh
- **Nature** : Site vitrine éditorial et catalogue interactif de parfums d'intérieur (sans e-commerce réel ni back-end)
- **Cadre** : Projet universitaire d'intégration Web Front-End réalisé en équipe collaborative (3 à 4 membres)
- **Positionnement** : Marque fictive minimaliste, botanique et haut de gamme dédiée à la qualité olfactive et sensorielle de l'air intérieur

---

## 2. Contexte et problématique

Les consommateurs cherchent de plus en plus des alternatives raffinées aux désodorisants industriels en aérosol, tout en souhaitant comprendre la composition, les notes olfactives et l'usage adapté à chaque pièce (salon, chambre, bureau, linge).

**Problématique :** Comment concevoir une interface Web rapide, accessible (WCAG 2.2 AA), responsive et techniquement exemplaire — exclusivement en HTML5, CSS3 natif et JavaScript ES6 sans framework — permettant d'explorer un catalogue olfactif, filtrer des créations et mémoriser des favoris ?

---

## 3. Objectifs du projet

1. **Objectifs UX / Produit** :
   - Présenter l'univers sensoriel d'ERIA AirFresh de façon cohérente et aérée.
   - Permettre la recherche, le filtrage par catégorie/favoris et le tri des produits.
   - Offrir une fiche produit détaillée par URL (`?id=`) avec pyramide olfactive.
   - Offrir un formulaire de contact complet avec retours accessibles côté client.
2. **Objectifs techniques & pédagogiques** :
   - Mettre en œuvre un Design System CSS3 natif (`@layer`, tokens à 2 niveaux, BEM, CSS Nesting, Container Queries, Grid et Flexbox).
   - Structurer le JavaScript avec des ES Modules (`import`/`export`) et stockage JSON.
   - Garantir une accessibilité clavier, lecteurs d'écran (`aria-live`, `aria-expanded`, contrastes AA) et fonctionnement de base sans JS.

---

## 4. Public cible & Personas

### Public cible
Particuliers sensibles au design d'intérieur et aux formulations botaniques (22–55 ans), ainsi que professionnels de l'hôtellerie boutique ou architectes d'intérieur recherchant une signature olfactive.

### Personas

| Persona | Profil | Besoin principal | Scénario sur le site |
| :--- | :--- | :--- | :--- |
| **Camille Laurent, 31 ans** | Architecte d'intérieur (Lyon) | Trouver rapidement des diffuseurs boisés pour un salon client de 40 m² | Filtre par *Diffuseurs*, compare la surface recommandée sur la fiche produit, ajoute en favoris |
| **Thomas Mercier, 42 ans** | Particulier soucieux des allergènes | Vérifier l'absence de phtalates et d'aérosols | Consulte *À propos* et les caractéristiques détaillées de la *Brume de Linge* |
| **Nadia Benali, 27 ans** | Utilisatrice mobile avec navigation clavier / lecteur d'écran | Parcourir le catalogue sur smartphone en mode sombre | Active le mode sombre, navigue au clavier et utilise les filtres avec annonces vocales |

---

## 5. Périmètre fonctionnel

### Inclus
- 5 pages HTML5 reliées entre elles.
- Catalogue de 10 produits fictifs chargés depuis `js/data/products.json`.
- Recherche dynamique, filtrage par catégorie, filtre favoris et tri par prix/nom.
- Fiche produit dynamique via paramètre `?id=` avec gestion des identifiants invalides.
- Favoris et thème clair/sombre persistés via `localStorage`.
- Validation côté client des formulaires Contact et Newsletter.

### Hors périmètre
- Panier d'achat, paiement en ligne, authentification utilisateur, base de données ou envoi SMTP serveur.

---

## 6. Arborescence des pages

```text
Accueil (index.html)
├── Catalogue (pages/products.html)
│   ├── ?category=diffuseurs | sprays | bougies | brumes
│   ├── ?favorites=1
│   └── Fiche produit (pages/product-detail.html?id=<slug>)
├── À propos (pages/about.html)
└── Contact (pages/contact.html)
```

---

## 7. Architecture technique & Design System

- **Couches CSS** : `@layer reset, tokens, base, layout, components, pages, utilities;`
- **Palette & Typographie** : Beige crème `#F5F0E8`, Blanc cassé `#FCFAF6`, Vert sauge `#87917A` (et variante contrastée `#55604A`), Vert foncé `#343D32`, Brun doux `#8B715D`, Texte `#282824`. Polices : `Cormorant Garamond` (titres) et `Plus Jakarta Sans` (interface).
- **Convention BEM** : appliquée à tous les composants (`.site-header__*`, `.product-card__*`, `.btn--*`, `.form__*`).
- **Container Queries** : `.product-card-slot` et `.toolbar-container` adaptent leur disposition selon leur largeur intrinsèque.
- **Modules ES6** : 8 modules spécialisés orchestrés par `js/main.js` (voir [architecture.md](./architecture.md)).

---

## 8. Maquettes & Zoning

Les schémas de zoning mobile (`375 px`) et desktop (`1440 px`) pour chacune des cinq pages sont détaillés dans [maquettes/wireframes.md](./maquettes/wireframes.md).

---

## 9. Contraintes techniques obligatoires

- Zéro framework CSS ou JS (pas de Bootstrap, Tailwind, React, Vue, Angular, jQuery).
- Images locales optimisées (`<picture>`, `srcset`, `sizes`, `width`/`height`, `loading="lazy"`).
- Conformité visée : **WCAG 2.2 niveau AA** et validation W3C HTML5/CSS3.

---

## 10. Planning prévisionnel & répartition des tâches (4 semaines)

| Phase | Semaine | Livrables | Répartition suggérée (équipe de 4) |
| :--- | :--- | :--- | :--- |
| Phase 1 | S1 | Analyse, maquettes, JSON catalogue | Tous (pilotage commun) |
| Phase 2 | S1–S2 | Design System CSS (`@layer`, tokens, BEM) & Header/Footer | Membre 1 & Membre 2 |
| Phase 3 | S2–S3 | Pages Accueil, Catalogue, Détail, À propos, Contact | 1 page majeure par membre |
| Phase 4 | S3 | Modules JS ES6 (filtres, favoris, thème, validation) | Membre 2 & Membre 3 |
| Phase 5 | S4 | Tests responsive, audit WCAG 2.2 AA, documentation & soutenance | Membre 4 + relecture croisée |
