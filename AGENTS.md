# Consignes du projet ecommerce-product-page

Page produit du défi Frontend Mentor « E-commerce product page ».

- Ce que le site doit faire : [docs/spec.md](docs/spec.md).
- Pourquoi ces choix : [décisions](docs/decisions/INDEX.md).
- Où ranger quoi : [docs/README.md](docs/README.md).
- La prochaine tâche est une carte du tableau, dans `backlog/tasks/`. Il n’y a pas de fichier de statut.

## Travailler

- Ouvrir la séance à la racine de ce dossier, jamais dans un sous-dossier.
- « Reprends » parle de ce projet. Le dire dans la première phrase, puis lire la carte « En cours ».
- Une carte, une branche `card/task-1-sujet`. Rien ne va directement sur `main`.
- Changer seulement les fichiers permis par la carte. Un travail découvert en route devient une autre carte.
- Le test d’abord, rouge pour la bonne raison. Ensuite le code le plus simple.
- Toute fiche passe par `docs/inbox/`, puis le script la range. En fin de séance, l’inbox est vide.
- Une idée va dans `backlog/drafts/`. Les notes de Backlog.md sont désactivées.
- Dépôt public : aucun secret, rien de personnel, même dans un titre d’enregistrement.

## Pile

- HTML, CSS et JavaScript natifs, en modules. Pas de framework, pas de construction. Le site publié est `src/` tel quel, sans aucun paquet.
- Node selon `.nvmrc`, pnpm selon `package.json`. Toujours pnpm, jamais npm ni npx. Python 3 sert la page en local.
- `src/` : la page, son style, ses scripts, ses images. `tests/browser/` : tests dans le navigateur. `docs/design/` : guide de style. `docs/brief/` : maquettes à comparer, jamais servies ni envoyées.

## Commandes essayées

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm start
pnpm check
pnpm format
```

- `pnpm start` sert la page sur http://127.0.0.1:4173/index.html.
- `pnpm check` vérifie tout. La vitesse prend une demi-minute.
- Si l’installation échoue parce que le magasin est en lecture seule, demander à Max de la lancer.

## Code

- Partir du petit écran. Éléments natifs d’abord : un lien mène quelque part, un bouton agit.
- Textes exacts du contenu de départ, apostrophe typographique de « they’ll » comprise.
- Afficher toute donnée avec `textContent`. Le calcul du panier reste séparé de l’affichage.
- Code et noms en anglais, intitulés des tests en français.
- Un test cible un rôle, un nom ou un libellé, jamais une classe CSS.
- Ne jamais désactiver un contrôle pour obtenir le vert.
