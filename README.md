# E-commerce product page

Solution au défi [Frontend Mentor — E-commerce product page](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6) : galerie, lightbox et panier en HTML, CSS et JavaScript natifs.

Site publié : https://maxi1993-tech.github.io/ecommerce-product-page/ (après la première publication).

Contenu de démonstration : le produit, les liens du menu et le bouton Checkout sont fictifs. Aucun paiement, aucune donnée enregistrée.

## Installer

Prérequis : Node (version de `.nvmrc`), pnpm 12.28.0, Python 3.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
```

## Lancer

```sh
pnpm start
```

Puis ouvrir http://127.0.0.1:4173/index.html. `Ctrl+C` arrête le serveur.

## Vérifier

```sh
pnpm check
```

Une seule commande vérifie tout : mise en forme, HTML, CSS, JavaScript, tests dans le navigateur, accessibilité, clavier, débordement et vitesse. Les tests démarrent eux-mêmes le serveur local. `pnpm test` lance seulement les tests, `pnpm check:a11y` seulement l'accessibilité, `pnpm format` remet en forme.

## Publier

Chaque fusion sur `main` relance les contrôles puis publie `src/` sur GitHub Pages (workflow `ci.yml`, job `deploy`). Aucune publication manuelle.

## Réglages GitHub nécessaires

À faire une fois par le propriétaire du dépôt :

- **Pages** : Settings → Pages → Source « GitHub Actions ». Sans ce réglage, le job `deploy` échoue.
- **Environnement `validation-max`** : Settings → Environments → New environment, reviewer requis = le propriétaire, option « Prevent self-review » décochée.
- **Protection de `main`** : PR obligatoire, contrôles `test` et `gate` requis avant fusion, fusion par écrasement.

## Revenir en arrière

Sur GitHub, ouvrir la PR fusionnée qui pose problème et cliquer « Revert », puis fusionner la PR de retour. La publication repart automatiquement de `main`.

## Crédits et licences

- Défi, maquettes, images, icônes et logo : [Frontend Mentor](https://www.frontendmentor.io), fournis pour ce défi.
- Police : [Kumbh Sans](https://fonts.google.com/specimen/Kumbh+Sans), licence SIL Open Font License, servie par le site.
- Code : licence à décider.
