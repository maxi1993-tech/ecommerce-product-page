---
id: TASK-5
title: Voir et vider le panier
status: À faire
assignee: []
created_date: '2026-12-23T19:00:46Z'
updated_date: '2026-12-27T18:54:08Z'
field_updated_at:
  content: '2026-12-27T18:54:08.544Z'
labels:
  - simple
dependencies:
  - TASK-4
ordinal: 5000
workflow_history:
  - at: '2026-12-23T19:00:46Z'
    status: À faire
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
### Résultat attendu
L’icône du panier ouvre un volet avec la ligne du produit et son total. La corbeille vide le panier, qui affiche alors « Your cart is empty. ».

### Recette d’essai
Ouvrir le panier, lire « $125.00 x 3 $375.00 », le vider et lire « Your cart is empty. ».
<!-- SECTION:DESCRIPTION:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
À prévoir en préparant la carte :
- À trancher avec Max : Checkout affiche-t-il « Démo : aucun paiement » ? La spec recommande oui.
- À trancher avec Max, contraste : la corbeille fournie (#C3CAD9) donne 1,64 sur blanc, pour 3 demandés. Suivre la maquette ou foncer.
- Étiquette « calcul » et un fichier de test .test.js : la carte calcule un total.
- Survol de l’icône du panier, plus foncée sur docs/brief/active-states-basket-filled.jpg : pas fait dans TASK-1.
- Vérifier le volet à 320 px, avec le texte à 200 %, et la fermeture avec Échap.

- Vu en préparant TASK-4, le 26 décembre 2026 : à 800 × 500 avec le texte à 200 %, page défilée, le bouton « Cart » se trouve derrière la croix de la galerie. Un double-clic sur la croix pourrait alors ouvrir le panier. À essayer.

- Demandé par Max le 27 décembre 2026 : le relecteur, pas la séance principale, vérifie qu’aucun essai n’est sauté ni effacé, et met quelques erreurs exprès dans une copie pour voir si les essais les attrapent. Le résultat s’écrit ici.
- Après la fusion, rien ne doit rester à enregistrer dans le projet : c’est la preuve attendue par ANCIENNE-8 de l’usine (l’ex-TASK-8).
<!-- SECTION:NOTES:END -->
