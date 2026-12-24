---
title: "Les maquettes ne sont plus publiées"
date: "2026-12-24"
status: active
type: decision
tags: [design,images]
---

# Les maquettes ne sont plus publiées

## Contexte

La licence de Frontend Mentor interdit de distribuer les fichiers de maquette d’un défi. Les 10 images étaient suivies par Git dans un dépôt public. Décidé le 24 décembre 2026.

## Solutions envisagées

Écarté : réécrire l’historique. Les anciennes versions du dépôt gardent donc les maquettes.

## Décision

Les maquettes restent seulement sur le PC, dans `docs/brief/`, que Git ignore. `docs/design/` garde le guide de style en texte.

## Raisons

Respecter la licence sans perdre les images qui servent à comparer la page.

## Conséquences

Une copie neuve du dépôt n’a pas les maquettes : il faut les reprendre auprès de Frontend Mentor. La page en ligne ne change pas.

## Références

- [Périmètre](../spec.md)
