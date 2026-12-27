---
id: TASK-4
title: Choisir une quantité et l’ajouter au panier
status: Terminé
assignee: []
created_date: '2026-12-23T19:00:46Z'
updated_date: '2026-12-26T20:19:42Z'
field_updated_at:
  status: '2026-12-26T20:19:42.818Z'
  labels: '2026-12-26T19:41:14.841Z'
  content: '2026-12-26T20:02:56.221Z'
labels:
  - simple
  - calcul
  - html
  - css
  - accessibilite
dependencies:
  - TASK-1
references:
  - src/menu.js
documentation:
  - docs/brief/active-states-basket-filled.jpg
  - docs/brief/mobile-design-basket-filled.jpg
modified_files:
  - src/cart.js
  - src/purchase.js
  - src/index.html
  - src/style.css
  - tests/cart.test.js
  - tests/browser/purchase.spec.js
ordinal: 4000
workflow_history:
  - at: '2026-12-23T19:00:46Z'
    status: À faire
  - at: '2026-12-26T19:49:30Z'
    from: À faire
    status: En cours
  - at: '2026-12-26T19:53:07Z'
    from: En cours
    status: Relecture
    checked: {ac: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]}
  - at: '2026-12-26T20:02:56Z'
    from: Relecture
    status: À essayer
  - at: '2026-12-26T20:19:42Z'
    from: À essayer
    status: Terminé
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
### Résultat attendu
Les boutons + et − changent la quantité. « Add to cart » l’ajoute au panier, et une pastille sur l’icône du panier montre le nombre d’articles.

Comportement :
- La quantité part de 0, augmente ou baisse de 1 à chaque clic, et ne descend jamais sous 0. À 0, le bouton − reste actif mais ne fait rien, pour ne pas perdre le focus. Les clics rapides comptent tous.
- Les ajouts s’additionnent : 3 puis 2 donnent 5. Après un ajout, la quantité revient à 0. Avec 0, « Add to cart » ne change rien. Choisi par Max le 26 décembre 2026.
- Un double-clic sur « Add to cart » n’ajoute donc qu’une fois, sans code en plus.
- Panier vide : pas de pastille. Ensuite, le nombre exact, sans maximum ni « 99+ ».
- Nom du bouton du panier pour un lecteur d’écran : « Cart » vide, puis « Cart, 1 item », « Cart, 5 items ».
- La quantité et l’ajout sont annoncés par deux zones `aria-live="polite"` : le nombre du sélecteur, et un texte caché « 5 items in cart » (« 1 item in cart » pour un seul), vide au départ et rempli après un ajout. Ne pas utiliser `role="status"` ni `output` : le test 9 de `tests/browser/gallery.spec.js` attend une seule zone de ce rôle sur la page.

Rangement :
- `src/cart.js` : le calcul seul, sans toucher à la page. `stepQuantity(quantity, step)` rend la nouvelle quantité, jamais sous 0, avec `step` égal à 1 ou −1. `addItems(inCart, quantity)` rend le nouveau nombre d’articles. Une entrée impossible lève `RangeError`. TASK-5 y ajoutera le total.
- `src/purchase.js` : la page seule. Il lit les boutons, appelle `src/cart.js` et affiche avec `textContent`. La page le charge comme `src/gallery.js`.
- `tests/cart.test.js` charge le module avec `await import('../src/cart.js')`, essayé avec le Node du projet.

Aspect :
- Pastille, mesurée sur la maquette : environ 19 × 13 px pour un chiffre, bouts ronds, orange, chiffre de 10 px en gras. Elle commence 9 px à droite du bord gauche de l’icône, et son milieu est à la hauteur du haut de l’icône. Elle s’élargit avec le nombre.
- Chiffre de la pastille, + et − en `var(--very-dark-blue)`, plus foncés que la maquette : choisi par Max le 26 décembre 2026. Contrastes calculés : 6,37 pour le chiffre (2,56 en blanc), 15,39 pour + et − (2,40 en orange).
- Au survol, + et − deviennent `var(--orange)`, et le bouton n’est plus transparent. Pour cela, écrire ces deux dessins dans la page avec `currentColor`, comme la croix de la galerie, en gardant les tracés de `icon-plus.svg` et `icon-minus.svg`.
- Le survol de « Add to cart » existe déjà.
- Sur téléphone, `touch-action: manipulation` sur + et − : deux appuis rapides ne zooment pas la page.

À lire en plus, seulement ces parties : dans `src/index.html`, le bouton `.cart`, le bloc `.purchase` et le bouton `.lightbox-close` ; dans `src/style.css`, `:root`, `.visually-hidden`, `.icon-button`, `.cart`, `.quantity` et `.add-to-cart`.

### Hors périmètre
- Ouvrir le panier, voir le total, le vider, survol de l’icône du panier : TASK-5. Un clic sur l’icône ne fait encore rien.
- Panier gardé après un rechargement : exclu par la spec, il repart vide.
- Écrire la quantité au clavier : Max a choisi non le 26 décembre 2026. + et − suffisent.
- Quantité maximale, stock.
- Double-clic sur la croix de la galerie : essayé dans Chromium le 26 décembre 2026, « Add to cart », + et − ne sont jamais derrière la croix, sur onze tailles de fenêtre de 800 à 1920 px (sept avec le texte à 200 %). `src/gallery.js` ne change pas.
- Mise à jour de `docs/spec.md`, fichier protégé : gardée à part dans `backlog/drafts/`.
- Les tests existants restent verts sans être modifiés.

### Recette d’essai
Avant : lancer pnpm start, puis ouvrir http://127.0.0.1:4173/index.html en grande fenêtre.
1. L’icône du panier n’a pas de pastille. Cliquer sur « Add to cart » avec 0 : rien ne change (critères 1 et 5).
2. Cliquer sur − : on reste à 0. Cliquer trois fois sur + : on lit 3 (critères 1 et 2).
3. Passer la souris sur + puis − : le signe foncé devient orange (critère 9).
4. Cliquer sur « Add to cart » : la pastille montre 3, la quantité revient à 0 (critère 3).
5. Choisir 2, puis double-cliquer sur « Add to cart » : la pastille montre 5, pas 7 (critères 4 et 6).
6. Au clavier : Tab jusqu’à +, Entrée, Tab jusqu’à « Add to cart », Espace. La pastille montre 6 (critère 7).
7. Réduire la fenêtre à la largeur d’un téléphone : la pastille reste sur l’icône, sans toucher la photo. Comparer sa place avec docs/brief/mobile-design-basket-filled.jpg ; le chiffre foncé est voulu (critères 8 et 10).
8. Recharger la page : la pastille disparaît, c’est voulu.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Au chargement, la quantité est 0, l’icône du panier n’a aucune pastille et son bouton se nomme « Cart » ; un clic sur « Decrease quantity » laisse 0, et un clic ensuite sur « Increase quantity » donne 1
- [x] #2 Trois clics sur « Increase quantity », dont un double-clic, donnent 3 ; un clic sur « Decrease quantity » donne 2
- [x] #3 Avec la quantité 3, « Add to cart » affiche 3 dans la pastille, nomme le bouton « Cart, 3 items » et ramène la quantité à 0
- [x] #4 Ajouter 3, puis 2, affiche 5 dans la pastille et nomme le bouton « Cart, 5 items » ; ajouter seulement 1 sur un panier vide le nomme « Cart, 1 item »
- [x] #5 Avec la quantité 0, « Add to cart » n’affiche aucune pastille sur un panier vide, et laisse 3 sur un panier de 3
- [x] #6 Avec la quantité 2 et un panier de 3, un double-clic sur « Add to cart » affiche 5, pas 7
- [x] #7 Au clavier, Entrée puis Espace sur « Increase quantity » donnent 2, Entrée sur « Decrease quantity » donne 1, et Espace sur « Add to cart » affiche 1 dans la pastille ; après chaque appui, le focus reste sur le bouton utilisé, y compris sur « Decrease quantity » arrivé à 0
- [x] #8 À 375 et 1440 px, avec 3 articles, à 2 px près : la pastille fait 19 × 13 px, commence 9 px à droite du bord gauche de l’icône du panier, et son milieu est à la hauteur du haut de l’icône
- [x] #9 Le chiffre de la pastille est rgb(29, 32, 37) sur rgb(255, 125, 26) ; les dessins + et − sont rgb(29, 32, 37), et chacun passe à rgb(255, 125, 26) au survol, sur un bouton d’opacité 1
- [x] #10 À 320 px, après cent clics sur « Increase quantity » et un ajout, la pastille montre 100 en entier, ne touche pas l’avatar, et rien ne dépasse en largeur, avec le texte à 100 % et à 200 %
- [x] #11 Le nombre du sélecteur est dans une zone aria-live="polite" ; une autre, invisible et vide au chargement, dit « 3 items in cart » après l’ajout de 3, puis « 5 items in cart » après l’ajout de 2, et « 1 item in cart » après un seul article
- [x] #12 Avec 3 articles dans le panier, à 375 et 1440 px, axe ne trouve aucune faute WCAG A et AA
- [x] #13 Calcul : stepQuantity(0, -1) rend 0, stepQuantity(3, -1) rend 2, stepQuantity(3, 1) rend 4 ; addItems(3, 2) rend 5, addItems(3, 0) rend 3, addItems(0, 0) rend 0
- [x] #14 Calcul : -1, 1.5, "2" et NaN, comme quantité de stepQuantity et comme chacune des deux valeurs d’addItems, lèvent RangeError ; stepQuantity(3, 2) et stepQuantity(3, 0) aussi
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Fait : calcul, achat sur la page, tests 1 à 14 verts, page regardée à 320, 375, 800 et 1440 px. Test 10 descellé une fois (défilement à 200 %).
Reste : relecture indépendante, essai par Max.
Piège : Node avertit que src/cart.js n'a pas de type déclaré (package.json hors carte) ; les tests passent.

Relecture de 92f7209 confirmée : 23 codes faussés essayés, 21 refusés. Les 15 tests d’achat sont verts dans Firefox et WebKit.
Conseils, sans blocage : aucun test ne voit les dessins + et − échangés, ni touch-action retiré.
En fin de carte : reporter dans la décision sur la galerie que le double-clic sur la croix a été essayé, sans effet sur « Add to cart ».
<!-- SECTION:NOTES:END -->

## Validation

Validée par Max le 2026-12-26.
Empreinte : addd06bc210c75e11f7d3f71960698fad9719df178e283877ebb3daf3773b140

## Tests corrigés

- 2026-12-26 · tests/cart.test.js, tests/browser/purchase.spec.js · Test 10 faux : à 200 %, le clic sur Add to cart fait défiler la page et l'en-tête sort de l'écran, donc toBeInViewport échoue même si la pastille est entière. Le test remonte à la pastille avant de la mesurer, les vérifications restent les mêmes.

## Tests scellés

- tests/cart.test.js : f57c1042227372ba5748b8539096fe7314e14dcd447cc1f9e795892bf80854e0
- tests/browser/purchase.spec.js : 58b0fef48a1136276e90a04db3dc35d618c40afbf4822cfa47b198aef711e71e

## Relecture

- confirmé · version 92f72099001eb226b22e2a779d2069af2995293f · auteur claude-sonnet-5-6 · relecteur claude-opus-5-6
