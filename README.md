# opositor.online (distribución)

PWA pública de **opositor.online**. Este repositorio contiene **solo** los archivos compilados servidos por GitHub Pages.

- App: https://opositor.online/
- El código fuente es privado y no se publica aquí.
- Tus datos (carpetas, tarjetas, historial) viven solo en tu dispositivo (IndexedDB); no se suben a GitHub.

**Pages:** un solo camino — rama `gh-pages` (Deploy from a branch). El workflow
`Deploy GitHub Pages` está desactivado a propósito; no uses Actions deploy-pages
aquí (duplicaba deploys y generaba emails de fallo).

Dominio: archivo `CNAME` con `opositor.online` (lo reinyecta el publish del repo privado).

Instalación: abre la URL en Chrome (Android) → Instalar aplicación. Las actualizaciones aparecen como «Nueva versión disponible» sin borrar tus datos.
