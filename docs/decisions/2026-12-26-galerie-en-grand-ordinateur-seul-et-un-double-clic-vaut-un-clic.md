---
title: "Galerie en grand : ordinateur seul, et un double-clic vaut un clic"
date: "2026-12-26"
status: draft
type: decision
tags: [javascript,design]
---

# Galerie en grand : ordinateur seul, et un double-clic vaut un clic

## Contexte

TASK-3, le 26 décembre 2026. La spec laissait ouverte la question du téléphone. Les deux autres points sont venus des essais de la page.

## Solutions envisagées

- Ouvrir aussi la galerie sur téléphone : écarté, l’image y prend déjà toute la largeur.
- Fermer seulement avec la croix et Échap : refusé à l’essai.
- Ignorer le second clic seulement sur le bouton d’ouverture et dans le vide : insuffisant, il agissait encore sur une flèche, une miniature ou un lien.
- Bloquer les clics pendant un court délai : écarté, un clic simple fait aussitôt doit marcher.

## Décision

- La galerie s’ouvre à partir de 800 px de large seulement.
- La croix, Échap et un clic dans le vide la ferment. Un clic sur l’image ou entre deux miniatures ne ferme rien.
- Un double-clic qui ouvre la galerie, ou la ferme dans le vide, compte comme un seul clic, où que tombe le second.

## Raisons

Fidélité aux maquettes sur téléphone, et gestes habituels d’une fenêtre sur ordinateur.

## Conséquences

- Un écouteur `click` en capture sur tout le document arrête la suite du double-clic, grâce à `event.detail`. Un troisième clic rapide au même endroit est ignoré aussi.
- Le double-clic sur la croix n’est pas couvert. Essayé pour TASK-4 dans Chromium : « Add to cart », + et − ne sont jamais derrière, aux tailles essayées. À revoir avec TASK-5 : à 800 × 500 avec le texte à 200 %, le bouton du panier s’y trouve.
- La spec ne cite encore que la croix et Échap.

## Références

- [Le script de la galerie](../../src/gallery.js)
- [Les tests de la galerie](../../tests/browser/lightbox.spec.js)
- [Périmètre](../spec.md)
