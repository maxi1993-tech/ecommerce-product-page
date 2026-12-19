---
name: 2026-12-19-vanilla-stack
description: HTML, CSS et JavaScript natifs, sans framework ni construction
type: decision
status: active
tags: [stack]
---

# Pile native sans construction

Proposé au cadrage le 19 décembre 2026, validé par Max avec le périmètre. Une seule page, un seul état (image affichée, quantité, panier) : le natif suffit. Les fenêtres (menu mobile, lightbox) partent de `dialog`, qui gère focus, Échap et fond inerte.

Écartés : React ou Vue (coût de construction sans besoin), bibliothèque de galerie (le natif couvre le défi). Limite : si un deuxième produit ou une vraie commande arrivent, réévaluer.
