---
title: "Garder une liste sans puces annoncée sur Safari"
date: "2026-12-24"
status: draft
type: guide
tags: [css,accessibilite]
---

# Garder une liste sans puces annoncée sur Safari

## Objectif

Une liste sans puces reste annoncée « liste » par Safari à un lecteur d’écran. Avec `list-style: none`, il annonce un simple groupe.

## Prérequis

Une liste `ul` ou `ol` placée hors d’un `nav`. Dans un `nav`, Safari garde la liste, selon la documentation MDN.

## Étapes

1. Dans le CSS de la liste, écrire `list-style-type: '';` : la puce est vide, donc invisible.
2. Ne pas ajouter `role="list"` : le contrôle HTML du projet le refuse comme inutile.

## Vérification

- Dans un test : `await expect(list).toHaveCSS('list-style-type', '""')`.
- Mesuré le 24 décembre 2026 dans WebKit 27.2, le moteur de Safari : « group » avec `none`, « list » avec la puce vide, boutons compris.
- Pas essayé : un vrai Safari avec VoiceOver.

## Références

- [La page MDN sur list-style](https://developer.mozilla.org/en-US/docs/Web/CSS/list-style)
- [Le style du site](../../src/style.css)
