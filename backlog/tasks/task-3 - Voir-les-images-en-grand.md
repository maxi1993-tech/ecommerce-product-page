---
id: TASK-3
title: Voir les images en grand
status: Terminé
assignee: []
created_date: '2026-12-23T19:00:46Z'
updated_date: '2026-12-26T14:18:18Z'
field_updated_at:
  status: '2026-12-26T14:18:18.329Z'
  labels: '2026-12-26T12:34:08.842Z'
  content: '2026-12-26T14:05:59.379Z'
labels:
  - simple
  - html
  - css
dependencies:
  - TASK-2
references:
  - src/gallery.js
  - src/menu.js
documentation:
  - docs/brief/desktop-design-lightbox.jpg
  - docs/brief/active-states-lightbox.jpg
modified_files:
  - src/index.html
  - src/style.css
  - src/gallery.js
  - tests/browser/lightbox.spec.js
  - tests/browser/gallery.spec.js
ordinal: 3000
workflow_history:
  - at: '2026-12-23T19:00:46Z'
    status: À faire
  - at: '2026-12-26T12:41:52Z'
    from: À faire
    status: En cours
  - at: '2026-12-26T12:45:29Z'
    from: En cours
    status: Relecture
    checked: {ac: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]}
  - at: '2026-12-26T12:50:00Z'
    from: Relecture
    status: En cours
  - at: '2026-12-26T12:51:32Z'
    from: En cours
    status: Relecture
  - at: '2026-12-26T12:55:12Z'
    from: Relecture
    status: À essayer
  - at: '2026-12-26T12:59:57Z'
    from: À essayer
    status: En cours
  - at: '2026-12-26T13:06:12Z'
    checked: {ac: [15]}
  - at: '2026-12-26T13:06:12Z'
    from: En cours
    status: Relecture
  - at: '2026-12-26T13:15:10Z'
    from: Relecture
    status: À essayer
  - at: '2026-12-26T13:17:37Z'
    from: À essayer
    status: En cours
  - at: '2026-12-26T13:24:41Z'
    from: En cours
    status: Relecture
    checked: {ac: [16, 17, 18, 19]}
  - at: '2026-12-26T13:33:10Z'
    from: Relecture
    status: En cours
  - at: '2026-12-26T13:45:23Z'
    from: En cours
    status: Relecture
  - at: '2026-12-26T13:53:38Z'
    from: Relecture
    status: En cours
  - at: '2026-12-26T13:54:00Z'
    from: En cours
    status: Relecture
  - at: '2026-12-26T14:05:59Z'
    from: Relecture
    status: À essayer
  - at: '2026-12-26T14:18:18Z'
    from: À essayer
    status: Terminé
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
### Résultat attendu
Sur ordinateur (dès 800 px), un clic sur la grande image ouvre la galerie en grand sur l’image affichée. Flèches et miniatures y changent l’image. La croix, Échap et un clic à côté la ferment.

Comportement :
- La galerie est un `dialog` ouvert avec `showModal()`, nommé « Image gallery ». Il gère seul Échap, le fond inerte et le retour du focus, comme dans `src/menu.js`.
- Ordre dans la galerie : croix « Close », « Previous image », « Next image », puis la liste « Gallery thumbnails » de quatre boutons.
- L’ouverture se fait par un bouton transparent « Enlarge image », avec `aria-haspopup="dialog"`. Il est posé sur la grande image et la couvre en entier, placé dans `.viewer`, donc avant les miniatures. L’image reste en dehors du bouton, pour que son texte soit toujours lu. Sous 800 px, il est en `display: none`.
- `shown` et `showPicture`, dans `src/gallery.js`, restent le seul endroit qui garde l’image affichée. `showPicture` met à jour la page et la galerie ensemble : image, texte, miniature marquée, annonce.
- La galerie a sa propre zone `role="status"` : celle de la page se tait quand la galerie est ouverte.
- Attention : `.thumbnails button` trouvera huit boutons au lieu de quatre. La liste des images se lit sur les miniatures de la page seulement.
- Un clic dans le vide ferme la galerie : le fond sombre, ou l’espace transparent autour de l’image et des miniatures. Un clic sur l’image ou entre deux miniatures ne ferme rien. Le bouton « Close » garde sa largeur de 32 px.
- Un double-clic compte comme un seul clic, pour ouvrir comme pour fermer dans le vide. Les clics rapides sur les flèches comptent tous.
- Si la fenêtre passe sous 800 px, la galerie se ferme, comme le menu avec `closeWhenWide`.

Aspect, mesuré sur la maquette à 1440 × 900 :
- Fond : `var(--overlay)`. La galerie est transparente et centrée.
- Image : carré de 550 px, coins de 1rem. Elle rétrécit si la fenêtre est basse, pour que tout reste visible.
- Croix : environ 20 px, blanche, alignée à droite sur l’image, 24 px au-dessus.
- Flèches : rond blanc de 56 px, centré sur le bord de l’image, dessin de 16 px de haut.
- Miniatures : 88 px, écart de 31 px, 40 px sous l’image, avec les mêmes états que sur la page.
- Survol : le dessin de la croix et des flèches devient orange. Pour cela, écrire ces SVG dans la page avec `currentColor` : la couleur d’un fichier SVG mis dans `img` ne se change pas.
- Focus : contour blanc dans la galerie, car le contour sombre de la page ne se voit pas sur ce fond.

À lire en plus, seulement ces parties : dans `src/index.html`, le bloc `.gallery` et les boutons du menu ; dans `src/style.css`, `:root`, `.visually-hidden`, `.icon-button`, `.menu::backdrop`, `button:focus-visible`, `.viewer`, `.large-image`, `.arrow` et `.thumbnails` ; dans `tests/browser/gallery.spec.js`, le début jusqu’à `expectMarked`, et le test 4.

Test existant à adapter : dans `tests/browser/gallery.spec.js`, le test 4 attend la première miniature juste après « Cart ». Le nouveau bouton vient s’intercaler. Changer seulement son point de départ : mettre le focus sur la première miniature, faire Maj+Tab, puis garder la suite telle quelle. Il doit rester vert avant et après le code, sous le même titre.

### Hors périmètre
- Galerie sur téléphone : Max a choisi non le 26 décembre 2026. Sous 800 px, rien ne change.
- Touches fléchées du clavier, zoom, glissement du doigt, animation, blocage du défilement de la page derrière.
- Quantité et panier (TASK-4 et TASK-5).
- Les flèches de la page restent cachées sur ordinateur. Les autres tests existants restent verts sans être modifiés.

### Recette d’essai
Avant : lancer pnpm start, puis ouvrir http://127.0.0.1:4173/index.html sur l’ordinateur, en grande fenêtre.
1. Cliquer sur la troisième miniature, puis sur la grande image : la galerie s’ouvre sur l’image 3, sur fond sombre (critères 1 et 2).
2. Cliquer sur la flèche droite deux fois : on voit l’image 4, puis la 1. Cliquer sur la flèche gauche : on revient à la 4 (critère 3).
3. Cliquer sur la deuxième miniature de la galerie : l’image 2 s’affiche, sa miniature a la bordure orange (critère 4).
4. Passer la souris sur la croix, puis sur une flèche : le dessin devient orange (critère 14).
5. Cliquer sur la croix : la galerie se ferme et la page montre l’image 2 (critère 5).
6. Rouvrir la galerie, cliquer sur l’image : rien ne se ferme. Cliquer sur le fond sombre à côté : la galerie se ferme (critère 15).
7. Double-cliquer sur la moitié gauche de la grande image : la galerie s’ouvre et reste ouverte. Double-cliquer au même endroit, dans le vide : elle se ferme et reste fermée (critères 16 et 17).
8. Au clavier : Tab jusqu’à la grande image, Entrée, Tab jusqu’à une flèche, Entrée, puis Échap. L’image change, puis la galerie se ferme (critères 6 et 7).
9. Rouvrir la galerie et comparer avec docs/brief/desktop-design-lightbox.jpg (critère 8).
10. Réduire la fenêtre à la largeur d’un téléphone : la galerie se ferme, et cliquer sur l’image ne fait rien (critères 10 et 11).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 À 1440 px, un clic au centre de la grande image, puis après fermeture un clic à 20 px de son coin bas droit, ouvrent chacun une fenêtre nommée « Image gallery » ; elle est fermée au chargement
- [x] #2 À 1440 px, après un clic sur la miniature 3 de la page, la galerie s’ouvre sur l’image 3 avec son texte, et seule sa troisième miniature est marquée : aria-current="true", bordure orange, image à 25 % d’opacité
- [x] #3 Dans la galerie, après un clic sur sa miniature 3, trois appuis sur « Next image » affichent 4, 1 puis 2, et deux appuis sur « Previous image » affichent 1 puis 4 ; à chaque fois le texte de l’image et la miniature marquée suivent
- [x] #4 Dans la galerie, un clic sur ses miniatures 2, 3, 4 puis 1 affiche à chaque fois l’image du même numéro avec son texte, et seule la miniature cliquée est marquée
- [x] #5 Un clic sur « Close » ferme la galerie ouverte sur l’image 1 et passée à l’image 2 : la page montre l’image 2 avec son texte, seule sa deuxième miniature est marquée, et le focus est sur « Enlarge image »
- [x] #6 Au clavier, Entrée puis, après fermeture, Espace sur « Enlarge image » ouvrent la galerie ; Échap la ferme à chaque fois et rend le focus à « Enlarge image »
- [x] #7 Galerie ouverte, le focus est sur « Close », puis Tab atteint « Previous image », « Next image » et les quatre miniatures dans l’ordre, chacun avec un contour blanc de 3 px ; douze appuis sur Tab n’atteignent jamais un élément de la page derrière
- [x] #8 À 1440 × 900, à 1 px près : image de 550 px de côté centrée en largeur, ronds de 56 px centrés sur ses bords gauche et droit à mi-hauteur, miniatures de 88 px placées 40 px sous l’image, fond noir à 75 %
- [x] #9 À 800 × 500 et à 1440 × 600, la croix, les deux flèches, l’image entière et les quatre miniatures sont visibles en entier dans la fenêtre, sans défilement, et l’image reste carrée
- [x] #10 À 800 px, « Enlarge image » est présent ; à 799, 375 et 320 px, il est absent et un clic au centre de la grande image n’ouvre rien
- [x] #11 Galerie ouverte à 1440 px sur l’image 3, passer la fenêtre à 375 px la ferme, et la page montre toujours l’image 3
- [x] #12 Dans la galerie, une zone role="status" invisible dit « Image 2 of 4 » après passage à l’image 2, avec le bon numéro à chaque changement
- [x] #13 Galerie ouverte à 1440 px, axe ne trouve aucune faute WCAG A et AA
- [x] #14 Dans la galerie, le dessin de « Close » est blanc et celui des flèches rgb(29, 32, 38) ; au survol, chacun passe à l’orange rgb(255, 125, 26)
- [x] #15 À 1440 × 900, un clic sur le fond sombre à 20 px du bord gauche de la fenêtre, puis après réouverture un clic au-dessus du coin haut gauche de l’image, ferment chacun la galerie : la page garde l’image choisie et le focus est sur « Enlarge image » ; un clic sur l’image ou entre deux miniatures ne ferme rien
- [x] #16 À 1440 × 900, un double-clic à x = 300, sur la grande image de la page, ouvre la galerie et la laisse ouverte
- [x] #17 À 1440 × 900, galerie ouverte, un double-clic à x = 300, dans le vide au-dessus de la grande image de la page, la ferme et la laisse fermée ; ensuite, un clic simple sur la grande image la rouvre
- [x] #18 À 1440 × 900, un clic dans le vide entre l’image de la galerie et la rangée de miniatures ferme la galerie
- [x] #19 Dans la galerie, depuis l’image 1, un double-clic sur « Next image » affiche l’image 3 et laisse la galerie ouverte
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Préparée le 2026-12-26. Mesures prises sur la maquette. Repris de la relecture de TASK-2 : le cas « miniature 3 puis flèche droite » est dans le critère 3.
Fait : galerie en grand et tests, check vert, page regardée à 375, 800 et 1440 px (Chromium). Code écrit par claude-sonnet-5-6.
Reste : relecture indépendante, puis essai par Max. Safari et Firefox pas essayés.
Piège : la fenêtre a un retrait en haut et en bas, sinon la bordure marquée dépasse de 2 px.

Relecture 1 refusée (version 5028ee6). À corriger :
1. Le bouton « Close » fait 550 px de large (`.lightbox-close`, `width: var(--size)`) : un clic dans le vide au-dessus de l’image, à 510 px de la croix, ferme la galerie ; le survol y colore la croix ; le contour au clavier entoure un rectangle vide. Attendu : un bouton d’environ 32 px autour de la croix, dont le dessin garde sa place actuelle (bord droit sur celui de l’image, 24 px au-dessus).
2. Aucun test ne mesure la croix : `justify-items: start` ou `margin-bottom: 0` restent verts. Rouvrir le test avec `card.js unseal`, puis ajouter un test qui mesure la largeur du bouton, le bord droit du dessin et l’écart de 24 px, et qui vérifie qu’un clic dans le vide au-dessus du coin gauche de l’image ne ferme rien. Ne pas affaiblir les autres tests.

Reprise après refus, faite : bouton « Close » de 32 px centré sur la croix (marge dans src/style.css), test 8 sur sa place à 1440 × 900 et 800 × 500, check vert, page regardée à 375, 800 et 1440 px. Code écrit par claude-sonnet-5-6.
Reste : nouvelle relecture indépendante, puis essai par Max. Safari et Firefox pas essayés.
Piège : en fenêtre basse la galerie est plus large que l’image, ne pas aligner la croix avec align-self: flex-end.

Essai de Max le 2026-12-26, non : « le clic en dehors de la modal ne ferme pas ». Critère 15 ajouté, à faire. Le test « 8 - la croix… » vérifie aujourd’hui qu’un clic dans le vide ne ferme rien : c’est devenu faux. Le rouvrir avec `card.js unseal`, retirer seulement ces deux dernières lignes de sa boucle, garder ses mesures (bouton de 32 px compris), puis ajouter le test du critère 15.
Essai dans Firefox et WebKit (le moteur de Safari) sur la version be93179 : 50 tests sur 50 verts dans chacun. Pas vérifié sur un vrai Mac ou iPhone.

Reprise pour le critère 15, faite : un clic dont la cible est le dialog lui-même ferme la galerie (src/gallery.js). check vert, 102 tests verts dans Firefox et WebKit, page regardée à 375, 800 et 1440 px. Code écrit par claude-sonnet-5-6.
Reste : relecture indépendante, puis essai par Max. Pas vérifié sur un vrai Mac ou iPhone.
Piège : Firefox et WebKit installés (1586, 2405) ne sont pas ceux de Playwright 1.65.2, il a fallu donner leur chemin (executablePath). Presser sur l'image et relâcher dans le vide ferme aussi la galerie.

Relecture de cc34d01 confirmée : 51 tests verts dans chacun des trois moteurs (Chromium, Firefox, WebKit).
Correction d’une note plus haut : presser sur l’image puis relâcher dans le vide ne ferme pas la galerie (Chromium, Firefox). Depuis une flèche, si.
À trancher par Max : un double-clic sur la moitié gauche de la grande image ouvre puis referme aussitôt la galerie. Piste : ignorer le second clic.
Hors carte : docs/spec.md, ligne 28, ne cite pas encore la fermeture par un clic à côté.

Demande de Max le 2026-12-26 : corriger le double-clic. Critères 16 à 19 ajoutés, à faire. Constaté dans Chromium, Firefox et WebKit : le double-clic sur l’image ouvre puis referme ; dans le vide, il ferme puis rouvre. Piste essayée sur une copie, bonne dans les trois : ignorer le second clic (`event.detail`) à l’ouverture et à la fermeture dans le vide. Le clavier donne `detail` = 0 et doit toujours marcher.
Critère 18 : déjà vrai dans le code, mais sans test. Critère 19 : déjà vrai, à protéger. Faire écrire les tests par `test-writer`, pas par l’auteur du code. `unseal` sert ici à ajouter des tests ; ne changer aucun test existant.

Reprise pour les critères 16 à 19, faite : le second clic d’un double-clic (`event.detail` > 1) n’ouvre pas la galerie et ne la ferme pas dans le vide (src/gallery.js). check vert, 55 tests verts dans Chromium, Firefox et WebKit, page regardée à 375, 800 et 1440 px. Code écrit par claude-sonnet-5-6.
Reste : relecture indépendante, puis essai par Max. Pas vérifié sur un vrai Mac ou iPhone.
Piège : les flèches ne doivent pas lire `detail`, les clics rapides y comptent tous.

Relecture de ba2ad65 refusée. Le second clic d’un double-clic est ignoré seulement sur « Enlarge image » et dans le vide ; ailleurs il agit encore, contre la phrase « Un double-clic compte comme un seul clic, pour ouvrir comme pour fermer dans le vide ». Constaté dans les trois moteurs, image 1 au départ :
- ouvrir, 1366 × 650, double-clic en (590, 590) : le second clic touche une miniature de la galerie, image 2 au lieu de 1 ;
- ouvrir, 1440 × 900, en (445, 411) : il touche « Previous image », image 4 au lieu de 1 ;
- fermer dans le vide, 1440 × 900, en (464, 717) : il touche une miniature de la page, image 3 au lieu de 1 ;
- fermer dans le vide, en (522, 878) : il suit le lien du pied de page.
Reste : des tests pour ces cas (critères 16 et 17), puis le code. Piste essayée par le relecteur, bonne dans les trois moteurs : après une ouverture ou une fermeture dans le vide, ignorer la suite du même double-clic où qu’elle tombe, par un écouteur `click` en phase de capture sur `document`, remis à zéro dès que `detail` vaut 0 ou 1. Les clics rapides sur les flèches comptent toujours.

Reprise après le refus de ba2ad65, faite : après une ouverture ou une fermeture dans le vide, un écouteur en capture sur document arrête la suite du même double-clic (event.detail > 1), lien compris ; il remplace les deux anciennes gardes (src/gallery.js). check vert, page regardée à 375, 800 et 1440 px. Code écrit par claude-sonnet-5-6.
Firefox et WebKit : 117 tests verts sur 118. Rouge dans Firefox : « 16 - … une miniature … », à sa précondition « partie commune » (30 fois sur 30). Le clic automatique d’ouverture y fait défiler la page de 101 px avant la mesure. Essayé à la souris dans Firefox, mêmes 1366 × 650 : double-clic image 1, clic simple image 2. Test non modifié, à juger.
Reste : relecture indépendante, puis essai par Max. Pas vérifié sur un vrai Mac ou iPhone. Piège : un clic de plus au même endroit, dans le délai du double-clic, compte comme sa suite et est ignoré.

Test 16 (miniature) réparé par l’auteur des tests, pas par l’auteur du code : 35 tests sur 35 verts dans Chromium, Firefox et WebKit (lightbox et gallery) ; les quatre tests ajoutés restent rouges sur le code de ba2ad65 dans les trois moteurs.

Relecture de 3b7f904 confirmée : 59 tests sur 59 verts dans Chromium, Firefox et WebKit. Ce compte remplace « 117 sur 118 » plus haut.
Pour TASK-4 : revoir le double-clic sur la croix quand la page a défilé ; « Add to cart » pourrait se trouver derrière.
<!-- SECTION:NOTES:END -->

## Validation

Validée par Max le 2026-12-26.
Empreinte : eb584dbf4fa34190835145d0c648a4c8eb2da00af97f0cac608c2b84da7e162b

## Tests corrigés

- 2026-12-26 · tests/browser/lightbox.spec.js, tests/browser/gallery.spec.js · Aucun test ne mesurait la croix : justify-items: start, margin-bottom: 0 ou un bouton de 550 px restaient verts. Ajouter la mesure du bouton, du bord droit du dessin, de l'écart de 24 px et du clic dans le vide.
- 2026-12-26 · tests/browser/lightbox.spec.js, tests/browser/gallery.spec.js · Max a demandé à l’essai qu’un clic à côté ferme la galerie (critère 15). Le test « 8 - la croix… » vérifiait le contraire : qu’un clic dans le vide au-dessus de l’image la laisse ouverte. Retirer ce clic et sa vérification, garder les mesures, ajouter le test 15.
- 2026-12-26 · tests/browser/lightbox.spec.js, tests/browser/gallery.spec.js · Ajouter les tests des critères 16 à 19 (doubles-clics, vide entre l’image et les miniatures), demandés par Max après son essai. Aucun test existant ne change.
- 2026-12-26 · tests/browser/lightbox.spec.js, tests/browser/gallery.spec.js · Les tests 16 et 17 ne visaient que x = 300, où le second clic tombe sur la grande image ou dans le vide : ils laissaient passer un second clic qui agit sur une flèche, une miniature ou un lien. Des tests sont ajoutés pour ces cas, aucun test existant ne change.
- 2026-12-26 · tests/browser/lightbox.spec.js, tests/browser/gallery.spec.js · Deux défauts dans les tests ajoutés, pas dans la page. 16 (miniature) : le clic de Playwright fait défiler la page avant d’ouvrir (101 px dans Firefox), et l’image était mesurée après ; la mesurer avant et ouvrir par un clic de souris. 17 (lien) : dans WebKit, le clic simple tentait une vraie connexion malgré l’interception ; la bloquer. Aucune vérification n’est retirée.

## Tests scellés

- tests/browser/lightbox.spec.js : e16e6246a29fbd006670669dc00338a57447d85cddc69d0edab6fd718ee2f2fb
- tests/browser/gallery.spec.js : d95acafb0c8108742578f8468b6927a1ee9d28287cffcfa4770d3c286c51cb38

## Relecture

- refusé · version 5028ee6e4171d6117521c9d9944280f9f8ed3db8 · auteur claude-sonnet-5-6 · relecteur claude-opus-5-6
- confirmé · version b0206d8d945c0a7e2c97e838aff99f8dae806c84 · auteur claude-sonnet-5-6 · relecteur claude-opus-5-6
- confirmé · version cc34d013b700c24e06b99c39515cff1efbb4916f · auteur claude-sonnet-5-6 · relecteur claude-opus-5-6
- refusé · version ba2ad65568dea29c3ce9363f367d78b24884c2dc · auteur claude-sonnet-5-6 · relecteur claude-opus-5-6
- confirmé · version 3b7f904e0a6fa18252f903b04fe163ae846f8442 · auteur claude-sonnet-5-6 · relecteur claude-opus-5-6
