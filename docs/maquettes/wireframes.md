# Maquettes et Zoning des pages — ERIA AirFresh

Ce document décrit le zoning structurel mobile et desktop des cinq pages de l'application avant intégration HTML/CSS.

---

## 1. Gabarit commun (Header & Footer)

### Mobile (`375 px` – `430 px`)

```text
+------------------------------------------+
| [Logo ERIA]       [♥ 0] [Sombre] [Menu≡] |
+------------------------------------------+
| (Tiroir déroulant si Menu ouvert)        |
|  - Accueil                               |
|  - Catalogue                             |
|  - À propos                              |
|  - Contact                               |
+------------------------------------------+
```

### Desktop (`1024 px` – `1440 px`)

```text
+-----------------------------------------------------------------------+
| [Logo ERIA]   Accueil   Catalogue   À propos   Contact   [♥ 0] [Mode] |
+-----------------------------------------------------------------------+
```

---

## 2. Page 1 : Accueil (`index.html`)

### Mobile (`375 px`)

```text
+-------------------------------+
| [Eyebrow]                     |
| H1: L'art du souffle botanique|
| Texte + Boutons CTA           |
| Stats (96% / 0% / 100%)       |
| [Image Hero 16:10]            |
+-------------------------------+
| Catégories (1 colonne)        |
+-------------------------------+
| Produits populaires (1 col)   |
+-------------------------------+
| Avantages (1 colonne)         |
+-------------------------------+
| Storytelling (Image puis txt) |
+-------------------------------+
| Newsletter (empilé)           |
+-------------------------------+
```

### Desktop (`1440 px`)

```text
+---------------------------------------------------------------+
| Hero : [Contenu gauche 50%]     | [Image salon travertin 50%] |
+---------------------------------------------------------------+
| Catégories : [Cat 1] [Cat 2] [Cat 3] [Cat 4]                  |
+---------------------------------------------------------------+
| Produits populaires : [Prod 1] [Prod 2] [Prod 3] [Prod 4]     |
+---------------------------------------------------------------+
| Avantages : [Avantage 1]    [Avantage 2]    [Avantage 3]      |
+---------------------------------------------------------------+
| Storytelling : [Photo atelier 50%] | [Histoire marque 50%]    |
+---------------------------------------------------------------+
| Newsletter : [Texte gauche]        | [Champ email + Bouton]   |
+---------------------------------------------------------------+
```

---

## 3. Page 2 : Catalogue (`pages/products.html`)

- **Mobile** : barre de recherche pleine largeur → puces de filtres sur plusieurs lignes → compteur & tri → grille 1 colonne.
- **Tablette (`768 px`)** : grille 2 colonnes (`grid--catalog`).
- **Desktop (`1440 px`)** : `@container catalog-toolbar (min-width: 48rem)` aligne recherche à gauche et filtres à droite ; grille 4 colonnes adaptative via `repeat(auto-fill, minmax(min(100%, 17.5rem), 1fr))`.

---

## 4. Page 3 : Détail produit (`pages/product-detail.html`)

- **Fil d'Ariane** : `Accueil / Catalogue / Nom du produit`
- **Desktop** : grille 2 colonnes (`Visuel carré 1:1` à gauche | `En-tête, prix, CTA favoris, pyramide olfactive 3 colonnes, caractéristiques <dl>` à droite), suivie d'une section **Suggestions similaires** (3 cartes).

---

## 5. Page 4 : À propos (`pages/about.html`)

- Bannière éditoriale → bloc histoire en split 2 colonnes → citation centrée (`container--narrow`) → grille 3 valeurs → grille 2×2 d'engagements.

---

## 6. Page 5 : Contact (`pages/contact.html`)

- Bannière → grille asymétrique (`0.85fr` coordonnées fictives à gauche | `1.15fr` formulaire accessible à droite) avec messages d'erreur sous chaque champ et bannière `aria-live="polite"`.
