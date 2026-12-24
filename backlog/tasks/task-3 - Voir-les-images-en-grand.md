---
id: TASK-3
title: Voir les images en grand
status: À faire
assignee: []
created_date: '2026-12-23T19:00:46Z'
updated_date: '2026-12-24T15:47:46Z'
field_updated_at:
  content: '2026-12-24T15:47:46.184Z'
labels:
  - simple
dependencies:
  - TASK-2
ordinal: 3000
workflow_history:
  - at: '2026-12-23T19:00:46Z'
    status: À faire
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
### Résultat attendu
Un clic sur la grande image ouvre la galerie en grand, où flèches et miniatures changent l’image. La croix et Échap la ferment.

### Recette d’essai
Ouvrir la galerie, parcourir les images et la fermer, à la souris puis au clavier.
<!-- SECTION:DESCRIPTION:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
À prévoir en préparant la carte :
- À trancher avec Max : la galerie s’ouvre-t-elle aussi sur téléphone ? La spec recommande non.
- Dépend du code de TASK-2 : un seul endroit garde l’image affichée, pour la page et la galerie.
- Maquette docs/brief/desktop-design-lightbox.jpg : ronds des flèches plus grands que sur téléphone, à cheval sur le bord de l’image, croix blanche.
- Le test 6 de TASK-1 cherche la première image de la page et les quatre miniatures : il doit rester vert.

- Vu à la relecture de TASK-2 : aucun test ne couvre miniature puis flèche. Ajouter : miniature 3, puis flèche droite, donne l’image 4.
<!-- SECTION:NOTES:END -->
