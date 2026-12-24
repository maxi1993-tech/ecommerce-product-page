---
id: TASK-6
title: Retirer les maquettes du dépôt public
status: Terminé
assignee: []
created_date: '2026-12-24T11:47:19Z'
updated_date: '2026-12-24T12:39:10Z'
field_updated_at:
  status: '2026-12-24T12:39:10.041Z'
  content: '2026-12-24T12:22:46.631Z'
labels:
  - simple
  - maintenance
dependencies: []
references:
  - docs/spec.md
  - AGENTS.md
  - README.md
modified_files:
  - docs/design/active-states-basket-empty.jpg
  - docs/design/active-states-basket-filled.jpg
  - docs/design/active-states-lightbox.jpg
  - docs/design/desktop-design-lightbox.jpg
  - docs/design/desktop-design.jpg
  - docs/design/desktop-preview.jpg
  - docs/design/mobile-design-basket-empty.jpg
  - docs/design/mobile-design-basket-filled.jpg
  - docs/design/mobile-design.jpg
  - docs/design/mobile-menu.jpg
  - docs/spec.md
  - AGENTS.md
  - README.md
  - CHANGELOG.md
ordinal: 6000
workflow_history:
  - at: '2026-12-24T11:47:19Z'
    status: À faire
  - at: '2026-12-24T12:18:57Z'
    from: À faire
    status: En cours
  - at: '2026-12-24T12:19:55Z'
    checked: {ac: [1, 2, 3, 4]}
  - at: '2026-12-24T12:19:55Z'
    from: En cours
    status: Relecture
  - at: '2026-12-24T12:22:46Z'
    from: Relecture
    status: À essayer
  - at: '2026-12-24T12:39:10Z'
    from: À essayer
    status: Terminé
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
### Résultat attendu
Les 10 maquettes du défi ne sont plus dans le dépôt public. Elles restent sur le PC de Max, dans `docs/brief/`, que Git ignore déjà, et servent toujours à comparer la page.

La page en ligne ne change pas.

### Hors périmètre
Les photos et icônes de la page (`src/images/`), le guide de style en texte, l’historique : les anciennes versions du dépôt gardent les maquettes.

### Recette d’essai
1. Dans le terminal, depuis l’usine : `pnpm check ecom`, et voir « Tout est bon. »
2. Dans l’explorateur de fichiers, ouvrir `docs/brief/` du site : les 10 images y sont.

### Raison de la maintenance
La licence de Frontend Mentor interdit de distribuer les fichiers de maquette d’un défi. Décidé par Max le 24 décembre 2026.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Aucune maquette .jpg n’est suivie par Git dans docs/, et les 10 images sont dans docs/brief/, identiques
- [x] #2 AGENTS.md, docs/spec.md et la carte TASK-1 mènent aux images de docs/brief/
- [x] #3 Le README ne dit plus que le site attend sa première publication
- [x] #4 Une décision datée explique le choix, et le contrôle complet du site est vert
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Fait : maquettes retirées de Git (copies identiques dans docs/brief/), renvois, README, décision, journal ; contrôle complet vert. Reste : relecture. Piège : l’historique garde les maquettes.
<!-- SECTION:NOTES:END -->

## Validation

Validée par Max le 2026-12-24.
Empreinte : 4c990cfb794f2aa2c93edad2d4bdc15735d4dc9fd0982f3f4ba737f8b0d2835b

## Relecture

- confirmé · version 15fe7bd1abb812a0788b041175fdc391be3a534e · auteur Sonnet 5.6 · relecteur Opus 5.6
