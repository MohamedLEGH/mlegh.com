(use-modules (gnu packages))

;; Build environment for the website (Astro + Typst WASM).
;; The CV PDFs have their own manifest in src/cv/manifest.scm.
;; Usage: guix shell -m manifest.scm -- npm ci && npm run build
(specifications->manifest
 '("node"                     ; Astro CLI, Vite and npm: runs `npm ci` and `npm run build`
   "git"                      ; `git submodule update --init` when cloning the CV submodule
   "fontconfig"               ; makes the system font list available to typst.ts (WASM compiler)
   "font-google-roboto"       ; Roboto, used by brilliant-cv for the CV header
   "font-adobe-source-sans")) ; Source Sans 3, used by brilliant-cv for the CV body text
