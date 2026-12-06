# mlegh.com

Site web personnel de **Mohamed Amine LEGHERABA** : <https://mlegh.com>

On y trouve les articles, les publications scientifiques, le CV et une page à
propos. Le site est bilingue français/anglais (`/` et `/en/`).

## Stack

- [Astro](https://astro.build) en sortie statique, avec Tailwind CSS ;
- CV écrit en [Typst](https://typst.app) et rendu en SVG au build, avec des
  variantes claire et sombre ; les sources vivent dans le sous-module `src/cv` ;
- articles en Markdown (content collections), RSS et sitemap ;
- déploiement statique par `rsync`, servi par Caddy.

## Développement

```bash
just dev     # serveur local dans l'environnement Guix
just build   # build dans dist/
just         # liste des recettes
```

Les commandes npm restent disponibles (`npm run dev`, `npm run build`,
`npm run preview`) mais le build de référence passe par Guix.

## Build reproductible (Guix)

`manifest.scm` fournit Node, git et les polices utilisées pour rendre le CV :

```bash
guix shell -m manifest.scm -- bash scripts/build.sh
```

`scripts/build.sh` ne relance `npm ci` que si `package-lock.json` ou la version
de Node changent. Le dépôt du CV (`src/cv`) a son propre manifeste pour
compiler les PDFs.

## Déploiement

```bash
just deploy
```

Le script construit le site dans l'environnement Guix puis publie `dist/` par
`rsync` vers `/srv/mlegh.com`. Le serveur (rsync, Caddy) est configuré une
seule fois, en dehors de ce dépôt.

## Structure

```text
src/
├── assets/       images et polices traitées par Astro
├── components/   composants d'interface
├── content/      articles (Markdown/MDX)
├── cv/           sous-module du dépôt du CV
├── data/         données des publications
├── i18n.ts       traductions et helpers FR/EN
├── layouts/      gabarits de page
├── pages/        routes (/publications, /cv, /blog, /en/…)
└── styles/       styles Tailwind
```

## Crédits

Le design s'appuie sur [Astro Cactus](https://github.com/chrismwilliams/astro-theme-cactus),
lui-même inspiré de [Bear Blog](https://github.com/HermanMartinus/bearblog/).
