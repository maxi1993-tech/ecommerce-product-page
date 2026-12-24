---
id: TASK-6
title: Retirer les maquettes du dépôt public
status: En cours
assignee: []
created_date: '2026-12-24T11:47:19Z'
updated_date: '2026-12-24T12:18:57Z'
field_updated_at:
  status: '2026-12-24T12:18:57.042Z'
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
- [ ] #1 Aucune maquette .jpg n’est suivie par Git dans docs/, et les 10 images sont dans docs/brief/, identiques
- [ ] #2 AGENTS.md, docs/spec.md et la carte TASK-1 mènent aux images de docs/brief/
- [ ] #3 Le README ne dit plus que le site attend sa première publication
- [ ] #4 Une décision datée explique le choix, et le contrôle complet du site est vert
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Pas commencée. Les 10 images sont déjà copiées dans docs/brief/, copies vérifiées identiques. Pas de `red` : carte de maintenance.
- `git rm` des 10 fichiers docs/design/*.jpg, nommés un par un. Garder docs/design/style-guide.md. Vérifier avant que chaque copie est identique dans docs/brief/.
- docs/spec.md:12 : `docs/brief/*.jpg`, seulement sur le PC. AGENTS.md:25 : `docs/design/` est le guide de style, `docs/brief/` les maquettes à comparer, jamais envoyées.
- README.md:7 : le site est en ligne, retirer « (après la première publication) ».
- Une décision datée, avec le script de l’usine : `node ../../scripts/notes.js new decision "Les maquettes ne sont plus publiées" --tags design,images`, remplir, `active`, puis `file`.
- CHANGELOG.md : une ligne en tête.
<!-- SECTION:NOTES:END -->

## Validation

Validée par Max le 2026-12-24.
Empreinte : 4c990cfb794f2aa2c93edad2d4bdc15735d4dc9fd0982f3f4ba737f8b0d2835b
