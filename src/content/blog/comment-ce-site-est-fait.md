---
title: 'Comment ce site est fait'
description: 'Un site statique en Astro, un CV écrit en Typst, le tout versionné sur GitHub : les choix techniques derrière mlegh.com.'
publishDate: '2026-11-26'
tags: ['site', 'technique']
---

Le site est un site statique généré avec [Astro](https://astro.build) : des pages HTML servies telles quelles, sans base de données ni serveur applicatif. C’est rapide, sobre et facile à héberger.

Mon CV est écrit en [Typst](https://typst.app) puis rendu directement dans la page, avec une variante claire et une variante sombre. Le contenu du CV vit dans un dépôt séparé, importé ici comme sous-module Git : une seule source de vérité.

Le tout est versionné sur GitHub. Pas de suivi publicitaire, pas de dépendance inutile.
