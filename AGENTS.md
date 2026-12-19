# Consignes du projet ecommerce-product-page

Page produit du défi Frontend Mentor « E-commerce product page ». Périmètre et sources : [spec.md](spec.md). Choix techniques : [décisions](docs/decisions/INDEX.md). Français simple pour les échanges, code et noms en anglais, intitulés des tests en français.

## Pile

- HTML, CSS et JavaScript natifs en modules, sans framework ni étape de construction. Le site servi est le dossier `src/` tel quel.
- Node selon `.nvmrc`, pnpm 12.28.0 (`devEngines` de `package.json`), Playwright 1.65.2 et `@axe-core/playwright` 4.14.1 pour les tests seulement. Le site ne dépend d'aucun paquet.
- Python 3 sert la page en local (`http.server`), pour les tests comme pour l'essai.

## Dossiers

- `src/` : la page (`index.html`), ses styles, ses scripts et ses ressources (`images/`, police). Rien d'autre.
- `tests/browser/` : tests Playwright. Aujourd'hui `smoke.spec.js` seul ; chaque carte ajoute son fichier (`c-001.spec.js`…).
- `tests/C-xxx.md` : liste publique des comportements de chaque carte, validée par Max avant les tests, ajoutée avec la carte.
- `design/` : maquettes JPEG du défi, pour comparer le rendu. Jamais servies.
- `docs/` : guide de style du défi, décisions techniques et leurs tags.
- `.github/workflows/` : `ci.yml` (tests, puis publication sur GitHub Pages depuis main) et `gate.yml` (approbation des tests par Max).

## Commandes essayées

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm test
pnpm start
```

`pnpm test` lance le serveur local tout seul. `pnpm start` sert la page sur http://127.0.0.1:4173/index.html.

- Toujours pnpm, jamais npm ni npx : `devEngines` refuse les autres gestionnaires (erreur `EBADDEVENGINES`).
- Si `node_modules/` existe déjà, l'installation peut être sautée. Dans un bac à sable où le magasin pnpm est en lecture seule, `pnpm install` échoue (`ERR_PNPM_STORE_DIR_OPEN_OPERATION_LOCK`) : demander à Max de la lancer. `pnpm test` affiche alors la même erreur en vérifiant les dépendances, puis lance les tests normalement.

## Règles

- Partir du petit écran. Éléments natifs d'abord (`button`, `dialog`, liens), ARIA seulement si le natif ne suffit pas. Un lien mène quelque part, un bouton agit.
- Textes exacts du contenu de départ, y compris l'apostrophe typographique de « they’ll ». Les textes lus sur les maquettes ou inventés sont listés dans `spec.md`.
- Afficher toute donnée avec `textContent`. Un module par comportement. Le calcul du panier reste séparé de l'affichage.
- Tests : cibler par rôle, nom ou libellé ; vérifier le résultat visible et le clavier, jamais une classe CSS. Chaque test commence par le numéro du comportement.
- Ne jamais désactiver un contrôle pour obtenir le vert. Une suite vide ne prouve rien.

## Ne pas modifier sans maintenance séparée

`AGENTS.md`, `.github/workflows/`, `playwright.config.js`, `package.json` et `pnpm-lock.yaml`. Les noms des jobs `test`, `deploy`, `check`, `approve`, le titre « gate <sha> » et l'étape « Navigateurs et accessibilité (Playwright, axe) » sont lus par l'outil de suivi de Max.

## Points à relire

- Chaque comportement de `tests/C-xxx.md` a au moins un test qui échoue sur une version fausse.
- Clavier dans les deux sens, focus visible, Échap ferme ce qui s'ouvre, focus rendu au déclencheur.
- Aucun défilement horizontal à 320 px, texte à 200 % lisible.
- Aucune requête vers un tiers (police comprise).
