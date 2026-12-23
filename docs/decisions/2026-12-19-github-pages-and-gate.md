---
title: "Publication et approbation sur GitHub"
date: "2026-12-19"
status: active
type: decision
tags: [github, publication, controles]
---

# Publication et approbation sur GitHub

## Contexte

Proposé le 19 décembre 2026, accepté par Max. Chaque changement doit être contrôlé, puis approuvé par Max, avant d’être en ligne.

## Décision

`ci.yml` contrôle chaque demande de fusion et publie `src/` sur GitHub Pages à chaque fusion sur `main`. `gate.yml` attend l’approbation de Max dans l’environnement `validation-max` et publie le statut `gate`. Il ne redemande rien tant que les tests et les réglages de contrôle restent identiques à un enregistrement déjà approuvé de la branche.

## Raisons

GitHub vérifie lui-même les contrôles et l’approbation.

## Conséquences

Une demande de fusion peut modifier ses propres contrôles : `gate` les surveille et les remet devant Max. Retour en arrière par le bouton « Revert » de la demande fusionnée.
