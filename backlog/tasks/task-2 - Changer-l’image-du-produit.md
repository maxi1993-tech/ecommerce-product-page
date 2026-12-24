---
id: TASK-2
title: Changer l’image du produit
status: Terminé
assignee: []
created_date: '2026-12-23T19:00:46Z'
updated_date: '2026-12-24T16:19:12Z'
field_updated_at:
  status: '2026-12-24T16:19:12.567Z'
  labels: '2026-12-24T15:36:26.189Z'
  content: '2026-12-24T16:19:12.721Z'
labels:
  - simple
  - html
  - css
dependencies:
  - TASK-1
references:
  - src/index.html
  - src/images/icon-previous.svg
  - src/images/icon-next.svg
documentation:
  - docs/brief/desktop-design.jpg
  - docs/brief/mobile-design.jpg
  - docs/brief/active-states-basket-filled.jpg
modified_files:
  - src/index.html
  - src/style.css
  - src/gallery.js
  - src/images/icon-previous.svg
  - src/images/icon-next.svg
  - tests/browser/gallery.spec.js
ordinal: 2000
workflow_history:
  - at: '2026-12-23T19:00:46Z'
    status: À faire
  - at: '2026-12-24T15:41:49Z'
    from: À faire
    status: En cours
  - at: '2026-12-24T15:44:21Z'
    checked: {ac: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
  - at: '2026-12-24T15:44:21Z'
    from: En cours
    status: Relecture
  - at: '2026-12-24T15:47:46Z'
    from: Relecture
    status: À essayer
  - at: '2026-12-24T15:55:50Z'
    from: À essayer
    status: En cours
  - at: '2026-12-24T15:57:36Z'
    from: En cours
    status: Relecture
  - at: '2026-12-24T16:00:07Z'
    from: Relecture
    status: À essayer
  - at: '2026-12-24T16:19:12Z'
    from: À essayer
    status: Terminé
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
### Résultat attendu
Un clic sur une miniature (ordinateur) ou sur une flèche (téléphone) affiche l’image choisie et marque la miniature active.

- Miniature active : bordure orange de 2 px et image pâlie à 25 %, comme sur la maquette. Au survol, une autre miniature pâlit à 50 %, sans bordure.
- Les flèches tournent en boucle : après la quatrième image vient la première, et avant la première vient la quatrième.
- Chaque miniature est un bouton, qui garde son image et son texte actuels. La miniature active porte `aria-current="true"`, les autres rien.
- Le texte de la grande image change avec elle. Image 1 : son texte actuel. Images 2, 3 et 4 : le texte de leur miniature.
- Un seul endroit garde l’image affichée, dans `src/gallery.js` : TASK-3 s’en servira pour la galerie en grand.
- Dessin des flèches : 12 px de haut au lieu de 14, et trait de 4 au lieu de 3 dans les deux fichiers SVG. Le rond reste à 40 px.
- Dans `src/style.css`, lire seulement `:root`, `.visually-hidden`, `.arrow` et `.thumbnails`.
- Safari n’annonce plus comme une liste un `ul` sans puces (`list-style: none`). Pour les miniatures, écrire `list-style-type: ""` dans le CSS. Ne pas utiliser `role="list"` : le contrôle HTML le refuse.

### Hors périmètre
Galerie en grand (TASK-3), quantité et panier. Pas de glissement du doigt, pas d’animation, pas de défilement automatique. Les flèches restent cachées sur ordinateur et les miniatures sur téléphone. Les tests de TASK-1 restent verts sans être modifiés.

### Recette d’essai
Avant : lancer pnpm start, puis ouvrir http://127.0.0.1:4173/index.html.
1. À 1440 px, à l’ouverture : la première miniature est pâle, avec une bordure orange (critère 1).
2. Cliquer sur les miniatures 2, 3, 4 puis 1 : la grande image suit, et la bordure orange aussi (critère 2).
3. Passer la souris sur une miniature non choisie : elle pâlit, sans bordure (critère 3).
4. Avec Tab, aller sur une miniature, puis appuyer sur Entrée, et sur Espace pour une autre : la grande image change (critère 4).
5. À 375 px, recharger la page, puis appuyer quatre fois sur la flèche droite : on voit les images 2, 3, 4, puis de nouveau la 1 (critère 5).
6. Appuyer une fois sur la flèche gauche : on voit l’image 4 (critère 6).
7. Comparer les flèches à docs/brief/mobile-design.jpg : même taille, même épaisseur (critère 7).
8. Appuyer encore une fois sur la flèche gauche, puis élargir la fenêtre à 1440 px : la grande image reste la 3 et la troisième miniature est marquée (critère 8).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 À 1440 px, à l’ouverture, seule la première miniature est marquée : aria-current="true", bordure orange de 2 px, image à 25 % d’opacité
- [x] #2 À 1440 px, un clic sur la miniature 2, 3, 4 puis 1 affiche à chaque fois la grande image du même numéro avec son texte, et seule la miniature cliquée est marquée
- [x] #3 À 1440 px, le survol d’une miniature non choisie passe son image à 50 % d’opacité, sans bordure orange
- [x] #4 À 1440 px, Tab atteint les quatre miniatures dans l’ordre avec un contour visible ; Entrée sur la deuxième affiche l’image 2, Espace sur la troisième affiche l’image 3, et le focus reste sur la miniature
- [x] #5 À 375 px, quatre appuis sur « Next image » affichent les images 2, 3, 4 puis 1
- [x] #6 À 375 px, depuis l’image 1, un appui sur « Previous image » affiche l’image 4
- [x] #7 À 375 px, le dessin de chaque flèche mesure 12 px de haut avec un trait de 4 dans son fichier SVG, dans un rond de 40 px
- [x] #8 À 375 px, l’image 3 choisie avec les flèches reste affichée quand la fenêtre passe à 1440 px, et seule la troisième miniature est marquée
- [x] #9 Après chaque changement d’image, une zone role="status" invisible à l’écran dit « Image 2 of 4 », avec le bon numéro ; elle est vide à l’ouverture
- [x] #10 La liste « Product thumbnails » a pour style de puce une chaîne vide, et non « none » : Safari continue de l’annoncer comme une liste de quatre éléments, et aucune puce ne se voit
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Fait : page en ligne et vérifiée le 2026-12-24, identique à main. Essai par Max : tout marche, photos des miniatures corrigées à sa demande (87,88 px pour 88). Deux relectures (Opus) confirmées.
Laissé à TASK-3 : test miniature puis flèche. Laissé à DRAFT-1 : Safari réel, lecteur d’écran, vrai téléphone.
<!-- SECTION:NOTES:END -->

## Validation

Validée par Max le 2026-12-24.
Empreinte : ada01466f370d915ecdb0b4fbad97cd258eeed1a71fb1c6afd45d243856c0fb4

## Tests corrigés

- 2026-12-24 · tests/browser/gallery.spec.js · aucun test ne vérifie la taille de la photo des miniatures : ajouter cette vérification, sans toucher aux autres tests

## Tests scellés

- tests/browser/gallery.spec.js : 324162608d011e15bca1f363e1eb74c5e2a0a2add7f8d8ab416b9f180f624d87

## Relecture

- confirmé · version a72d6f85bbefbd5b8e3fe5c229a6b59c2e29af89 · auteur claude-sonnet-5-6 · relecteur claude-opus-5-6
- confirmé · version 48bcb1f2e883df0ff138cb095974ff971efc50e9 · auteur claude-sonnet-5-6 · relecteur claude-opus-5-6
