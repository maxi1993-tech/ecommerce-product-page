---
name: 2026-12-19-github-pages-and-gate
description: Tests et publication par GitHub Actions, approbation des tests par Max
type: decision
status: active
tags: [hosting, testing]
---

# Publication et approbation sur GitHub

Proposé le 19 décembre 2026, accepté par Max. `ci.yml` lance les tests Playwright sur chaque PR et publie `src/` sur GitHub Pages à chaque fusion sur main. `gate.yml` attend l'approbation de Max dans l'environnement `validation-max` et publie le statut `gate` ; il ne redemande rien tant que les tests restent identiques à un commit déjà approuvé de la branche.

Raison : GitHub vérifie lui-même les tests et l'approbation, l'outil de suivi de Max lit ses réponses. Retour arrière par revert de la PR.

Limites : une PR peut modifier ses propres workflows ; ces fichiers ne changent qu'en maintenance relue. Les noms des jobs et des étapes sont lus par l'outil de suivi.
