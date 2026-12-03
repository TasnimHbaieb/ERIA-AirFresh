# Rapport d'intégration de l'IA — Projet ERIA AirFresh

Ce document retrace de manière transparente l'utilisation réelle de l'intelligence artificielle lors de la conception, du développement et des vérifications qualité du projet **ERIA AirFresh**. Aucun test externe ni intervention humaine fictive n'a été ajouté.

---

## 1. Outils IA réellement utilisés

| Outil / Agent | Rôle dans le projet |
| :--- | :--- |
| **Assistant de développement IA (Antigravity / Gemini)** | Structuration de l'arborescence, génération du code HTML5/CSS3/JS ES6, scripts de compression d'images, rédaction de la documentation et correction itérative après tests |
| **Sous-agent de génération d'images (`image-generator`)** | Génération des photographies d'ambiance et de studio produit (7 visuels obtenus avant atteinte du quota) |
| **Sous-agent navigateur automatisé (`browser`)** | Tests fonctionnels, inspection console/réseau, vérification du DOM, des boîtes englobantes à `1440x900` et `375x812`, et captures d'écran réelles |

---

## 2. Tâches réalisées avec l'IA

1. **Architecture & Design System CSS** : mise en place des 7 couches `@layer`, des tokens fondamentaux et sémantiques (thème clair/sombre), de la convention BEM et de deux `@container` queries.
2. **Catalogue JSON & modules ES6** : création de `js/data/products.json` (10 produits) et de 8 modules JavaScript natifs.
3. **Production & optimisation des médias** : génération de 7 photographies au format JPEG, redimensionnement/compression via script PowerShell `.NET System.Drawing` (`-400w.jpg`, `-800w.jpg`, `-640w.jpg`, `-1200w.jpg`), puis création de 5 illustrations SVG studio complémentaires pour pallier l'épuisement du quota de génération d'images.
4. **Tests en navigateur réel et débogage** : audit complet sur serveur HTTP local (`127.0.0.1:8787`), identification d'anomalies CSS sur mobile `375 px`, correction puis contre-vérification.

---

## 3. Exemples d'itérations et décisions techniques

### Itération 1 — Syntaxe CSS Nesting natif
- **Observation** : en SCSS on écrit `&--primary`, mais en CSS Nesting natif cela est invalide car `--primary` est interprété différemment d'un sélecteur composé.
- **Code accepté / corrigé** : utilisation systématique de `&.btn--primary`, `&.is-active`, `&.product-card--featured` dans l'ensemble des feuilles CSS natives.

### Itération 2 — Gestion du quota de génération d'images (HTTP 429 / 503)
- **Limite rencontrée** : après 7 images générées avec succès (`hero-atelier`, `about-atelier`, `diff-bois-cedre`, `spray-figuier-sauvage`, `brume-lin-lavande`, `diff-vetiver-bergamote`, `bougie-pin-eucalyptus`), le service de génération a renvoyé des erreurs `RESOURCE_EXHAUSTED` (429) et `Unavailable` (503).
- **Décision** : plutôt que de réutiliser des images génériques hors sujet ou des URLs externes interdites par le cahier des charges, 5 illustrations vectorielles SVG dédiées aux teintes exactes de la marque ont été écrites dans `assets/images/` (`bougie-terre-ambre.svg`, `diff-ultrason-ceramique.svg`, `spray-neroli-the.svg`, `brume-atelier-eucalyptus.svg`, `coffret-decouverte-herbarium.svg`).

### Itération 3 — Bugs détectés par le test navigateur réel (`375x812` et `1440x900`)
- **Problèmes identifiés lors de la première passe** :
  1. À `375 px`, `.site-header__actions` dépassait du bord droit (`x = 443,88 px`), rendant le bouton du menu mobile inaccessible au clic tactile.
  2. Sur `pages/products.html` à `375 px`, `.catalog-toolbar__search` avait `flex: 1 1 18rem` à l'intérieur d'un conteneur en `flex-direction: column`, ce qui étirait le champ de recherche sur `288 px` de hauteur et décalait l'icône loupe dans le vide.
  3. Sur `index.html` desktop, `.hero__media` affichait une fine bande vide sous l'image car la balise `<picture>` n'héritait pas de `block-size: 100%`.
  4. Sur `pages/product-detail.html`, deux `<h1>` (dont un masqué via `hidden`) coexistaient dans le DOM.
- **Modifications appliquées** :
  - Masquage du texte `[data-theme-label]` sous `32rem`, réduction de l'espacement et `display: contents` sur `.site-nav` en mobile (`navigation.css`, `header.css`, `buttons.css`).
  - Passage de `flex: 1 1 18rem` uniquement dans la `@container catalog-toolbar (min-width: 48rem)` et `flex: none; inline-size: 100%` par défaut (`products.css`).
  - Ajout de `picture { display: block; inline-size: 100%; block-size: 100%; }` dans `home.css`, `product-card.css` et `product-detail.css`.
  - Suppression du nœud `#product-not-found` ou `#product-detail-view` non pertinent dans `product-detail.js` afin de conserver un unique `<h1>` dans le DOM.
- **Vérification après correction** : les tests de seconde passe ont confirmé `right <= 344 px` à `375 px`, ouverture/fermeture tactile du menu mobile, disparition du décalage de `256 px` sur la barre de recherche, `0 px` d'espace sous l'image Hero et exactement `1` `<h1>` sur la fiche produit.

---

## 4. Limites rencontrées & points à compléter par l'équipe

1. **Validations externes non exécutées automatiquement** : les validateurs W3C HTML/CSS et l'extension Axe DevTools n'ont pas été lancés depuis le poste dans cette session ; ils doivent être exécutés par l'équipe avant la soutenance (voir le tableau de suivi dans [rapport-presentation.md](./rapport-presentation.md)).
2. **Journal de contribution humaine** : la table ci-dessous est prête à être complétée par chaque membre du groupe lors de ses ajouts manuels.

| Date | Membre | Tâche effectuée / vérifiée | Outil utilisé | Résultat / commentaire |
| :--- | :--- | :--- | :--- | :--- |
| *À compléter* | *Membre 1* | Validation W3C HTML sur les 5 pages | W3C Markup Validator | *En attente* |
| *À compléter* | *Membre 2* | Validation W3C CSS (`css/main.css`) | W3C CSS Validator | *En attente* |
| *À compléter* | *Membre 3* | Audit accessibilité automatique | Axe DevTools | *En attente* |
| *À compléter* | *Membre 4* | Tests clavier manuels sur navigateur cible | Chrome / Firefox | *En attente* |
