---
title: "Essayer la page dans Firefox et WebKit"
date: "2026-12-26"
status: draft
type: guide
tags: [tests,debug]
---

# Essayer la page dans Firefox et WebKit

## Objectif

Lancer les tests de la page dans Firefox et dans WebKit, le moteur de Safari, sans changer les réglages du projet, qui ne lancent que Chromium.

## Prérequis

Les deux moteurs dans `~/.cache/ms-playwright/`. Le 26 décembre 2026, `firefox-1586` et `webkit-2405` marchent avec Playwright 1.65.2, qui en attend d’autres : il faut donc donner leur chemin.

## Étapes

1. Dans un dossier temporaire, hors du projet, écrire une configuration par moteur : `testDir` vers `tests/browser`, `outputDir` temporaire, et un `webServer` Python sur un port à part.
2. Donner le moteur dans `use.launchOptions.executablePath` : `firefox-1586/firefox/firefox` ou `webkit-2405/pw_run.sh`. Prendre l’appareil `Desktop Firefox` ou `Desktop Safari`.
3. Lancer `pnpm exec playwright test -c` avec chaque configuration. Les deux moteurs peuvent tourner en même temps.

## Vérification

- Mesuré le 26 décembre 2026 : 50 tests en 29 secondes dans Firefox et 38 secondes dans WebKit, lancés ensemble. En fin de carte, 59 tests verts sur 59 dans chacun.
- Piège : le clic automatique de Playwright fait défiler la page si la cible dépasse de la fenêtre, de 101 px dans Firefox. Mesurer la place des éléments avant, et cliquer avec `page.mouse`.
- Piège : WebKit tente une vraie connexion quand un test suit un lien extérieur, même intercepté. Donner au test un `proxy` où rien n’écoute.
- Pas essayé : un vrai Safari, sur Mac, iPhone ou iPad.

## Références

- [Les réglages des tests](../../playwright.config.js)
- [Les tests de la galerie](../../tests/browser/lightbox.spec.js)
