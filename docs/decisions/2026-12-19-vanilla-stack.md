---
title: "HTML, CSS et JavaScript natifs, sans construction"
date: "2026-12-19"
status: active
type: decision
tags: [html, css, javascript, architecture]
---

# HTML, CSS et JavaScript natifs, sans construction

## Contexte

Une seule page, un seul état : image affichée, quantité, panier. Proposé au cadrage le 19 décembre 2026, validé par Max avec le périmètre.

## Solutions envisagées

Écartés : React ou Vue (coût de construction sans besoin), une bibliothèque de galerie (le natif couvre le défi).

## Décision

HTML, CSS et JavaScript natifs, sans framework ni étape de construction. Les fenêtres (menu mobile, galerie en grand) partent de `dialog`.

## Raisons

Le natif suffit. `dialog` gère le focus, Échap et le fond inerte.

## Conséquences

Si un deuxième produit ou une vraie commande arrivent, réévaluer.
