---
title: "Police servie par le site"
date: "2026-12-19"
status: active
type: decision
tags: [css, performance, design]
---

# Police servie par le site

## Contexte

Le guide de style demande la police Kumbh Sans. Proposé au cadrage le 19 décembre 2026, validé par Max avec le périmètre.

## Solutions envisagées

Écarté : un lien vers Google Fonts, qui envoie l’adresse IP du visiteur.

## Décision

Les fichiers woff2 de Kumbh Sans 400 et 700 (licence SIL OFL) sont servis depuis `src/`.

## Raisons

Aucune requête vers Google : rien n’est transmis à un tiers et la page ne dépend d’aucun service externe.

## Conséquences

Deux graisses seulement, comme le guide de style.
