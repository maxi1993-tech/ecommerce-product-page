---
id: TASK-4
title: Choisir une quantité et l’ajouter au panier
status: À faire
assignee: []
created_date: '2026-12-23T19:00:46Z'
updated_date: '2026-12-24T15:23:43Z'
field_updated_at:
  content: '2026-12-24T15:23:43.902Z'
labels:
  - simple
dependencies:
  - TASK-1
ordinal: 4000
workflow_history:
  - at: '2026-12-23T19:00:46Z'
    status: À faire
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
### Résultat attendu
Les boutons + et − changent la quantité, « Add to cart » l’ajoute et la pastille du panier affiche le nombre d’articles.

### Recette d’essai
Choisir 3, ajouter au panier, et voir 3 sur l’icône du panier.
<!-- SECTION:DESCRIPTION:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
À prévoir en préparant la carte :
- À trancher avec Max : 3 puis 2 ajoutés font-ils 5 ? Avec 0, le bouton ne change rien ? La quantité revient-elle à 0 après un ajout ? La spec recommande oui aux trois.
- À trancher avec Max, contraste : le chiffre blanc de la pastille sur orange donne 2,56 pour 4,5 demandés, axe risque de le refuser. Un chiffre foncé donne 6,38. Les icônes + et − donnent 2,41, et 1,73 au survol, pour 3 demandés. Suivre la maquette ou foncer.
- Étiquette « calcul » et un fichier de test .test.js : la carte compte des articles.
- Penser à zéro et à un grand nombre dans la pastille. Le bouton doit garder un nom clair pour un lecteur d’écran.
<!-- SECTION:NOTES:END -->
