---
id: TASK-1
title: Voir la fiche produit sur téléphone et ordinateur
status: À faire
assignee: []
created_date: '2026-12-23T19:00:46Z'
updated_date: '2026-12-24T11:47:19Z'
field_updated_at:
  content: '2026-12-24T11:47:19.143Z'
labels:
  - simple
  - html
  - css
dependencies: []
references:
  - src/index.html
  - src/style.css
  - docs/design/style-guide.md
  - tests/browser/smoke.spec.js
  - docs/decisions/2026-12-19-vanilla-stack.md
documentation:
  - docs/brief/desktop-design.jpg
  - docs/brief/mobile-design.jpg
  - docs/brief/mobile-menu.jpg
  - docs/brief/active-states-basket-filled.jpg
modified_files:
  - src/index.html
  - src/style.css
  - src/menu.js
  - src/fonts/kumbh-sans-400.woff2
  - src/fonts/kumbh-sans-700.woff2
  - src/fonts/OFL.txt
  - tests/browser/product-page.spec.js
ordinal: 1000
workflow_history:
  - at: '2026-12-23T19:00:46Z'
    status: À faire
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
### Résultat attendu
La page montre l’en-tête, le produit, les prix, la grande image et ses miniatures, avec la police et les couleurs du guide. Sur téléphone, le menu s’ouvre et se ferme au clic et au clavier.

- 375 px : liens derrière un bouton, image pleine largeur avec flèches, pas de miniatures.
- 1440 px : liens dans l’en-tête, image et 4 miniatures à gauche, texte à droite. Le passage de l’un à l’autre est choisi selon le contenu.
- HTML natif (header, nav, main), CSS du téléphone d’abord, police servie par le site.
- Police : fichiers latin 400 et 700 du paquet npm @fontsource/kumbh-sans, avec sa licence OFL.
- Menu avec `dialog`. Images de src/images : logo.svg, image-avatar.png, icon-cart.svg, icon-menu.svg, icon-close.svg, icon-previous.svg, icon-next.svg, icon-minus.svg, icon-plus.svg, image-product-1 à 4 (.jpg et -thumbnail.jpg).
- Pied de page, en anglais : « Challenge by Frontend Mentor. Coded by maxi1993-tech. Demo store: the product and the links are fictional. » Le nom mène à https://github.com/maxi1993-tech.

### Hors périmètre
Changer d’image, galerie en grand, quantité et panier qui réagissent. Les flèches, +, −, « Add to cart » et l’icône du panier se voient, sans effet pour l’instant.

### Recette d’essai
1. Lancer pnpm start, ouvrir http://127.0.0.1:4173/index.html.
2. À 1440 px puis à 375 px, comparer aux maquettes : couleurs, espacements, survol des liens et du bouton.
3. Sur téléphone, ouvrir le menu, puis le fermer avec la croix et avec Échap.
4. Agrandir le texte à 200 % : rien ne se chevauche.
5. En bas de la page, lire « Coded by maxi1993-tech » et « Demo store », puis cliquer sur le nom : ton GitHub s’ouvre.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 L’onglet affiche « Fall Limited Edition Sneakers | Sneaker Company »
- [ ] #2 À 1440 px, l’en-tête montre le logo « sneakers », un bouton « Cart » et l’avatar
- [ ] #3 À 1440 px, la navigation montre une fois chacun, dans l’ordre : Collections, Men, Women, About, Contact
- [ ] #4 À 1440 px, un seul titre principal « Fall Limited Edition Sneakers », précédé de « Sneaker Company », et la description exacte de la page de départ, apostrophe de « they’ll » comprise
- [ ] #5 À 1440 px, on lit le prix « $125.00 », la remise « 50% » et l’ancien prix « $250.00 » barré
- [ ] #6 À 1440 px, la grande image a un texte qui décrit le produit, ni vide ni nom de fichier, et quatre miniatures la suivent
- [ ] #7 À 1440 px, le survol de « Women » fait apparaître un trait orange sous le lien
- [ ] #8 À 1440 px, Tab parcourt le logo, les cinq liens puis « Cart », dans l’ordre visuel, avec un contour visible
- [ ] #9 À 375 px, les cinq liens sont cachés et un bouton « Open menu » est visible
- [ ] #10 À 375 px, clic ou Entrée sur « Open menu » montre les cinq liens dans un panneau à gauche, le reste est assombri et hors d’atteinte du clavier ; « Close menu » ou Échap referme et le focus revient sur « Open menu »
- [ ] #11 Le fichier de police du site est chargé et le titre s’affiche en Kumbh Sans, sans requête vers un autre site
- [ ] #12 Le pied de page dit « Coded by maxi1993-tech », avec un lien vers https://github.com/maxi1993-tech, et « Demo store: the product and the links are fictional. » ; « Your Name Here » n’apparaît plus
- [ ] #13 À 375 px, menu ouvert, axe ne trouve aucune faute
<!-- AC:END -->

## Validation

Validée par Max le 2026-12-24.
Empreinte : fae9be1f4569b85e7e4c63eec222e0d15b306c1fdb14e47f687feae9051e78c6
