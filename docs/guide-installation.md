# Guide d'installation et de prise en main — ERIA AirFresh

## 1. Prérequis

- Un navigateur web moderne à jour (Chrome, Edge, Firefox ou Safari).
- **Python 3** (ou une extension de serveur local type *VS Code Live Server* / `npx serve`).
- **Git** installé localement pour le suivi des versions.

> **Pourquoi un serveur HTTP local est-il nécessaire ?**
> Les navigateurs appliquent la politique de sécurité CORS aux balises `<script type="module">` ainsi qu'aux requêtes `fetch('./js/data/products.json')`. Ouvrir `index.html` directement par double-clic (`file:///...`) bloque le chargement des modules JavaScript ES6.

---

## 2. Récupération et lancement local

### Étape 1 : Récupérer le dépôt

```bash
git clone <URL_DU_DEPOT_GITHUB>
cd ERIA-AirFresh
```

### Étape 2 : Démarrer un serveur local

#### Avec Python 3

```bash
python -m http.server 8080
```

#### Avec VS Code Live Server

1. Ouvrir le dossier `ERIA-AirFresh` dans Visual Studio Code.
2. Cliquer sur **Go Live** dans la barre d'état ou effectuer un clic droit sur `index.html` → **Open with Live Server**.

### Étape 3 : Ouvrir dans le navigateur

Accéder à :
- Accueil : `http://127.0.0.1:8080/index.html`
- Catalogue : `http://127.0.0.1:8080/pages/products.html`
- Fiche produit : `http://127.0.0.1:8080/pages/product-detail.html?id=diff-bois-cedre`
- À propos : `http://127.0.0.1:8080/pages/about.html`
- Contact : `http://127.0.0.1:8080/pages/contact.html`

---

## 3. Dépannage rapide

| Symptôme | Cause probable | Solution |
| :--- | :--- | :--- |
| Le catalogue reste figé ou `product-detail.html` affiche « Chargement… » | Ouverture directe en `file://` | Lancer le serveur HTTP local (`python -m http.server 8080`) |
| Les favoris disparaissent à la fermeture | Mode navigation privée bloquant `localStorage` | Tester dans une fenêtre standard |
| Les modifications CSS ne s'affichent pas | Cache navigateur | Recharger avec `Ctrl + F5` (ou vider le cache dans DevTools) |
