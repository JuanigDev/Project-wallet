---
name: bump-cache
description: Sube la versión de caché del service worker (sw.js) y verifica que los assets precacheados estén completos. Usar antes de publicar cambios en index.html, manifest.json o icon.svg.
disable-model-invocation: true
---

# bump-cache

1. Leé `sw.js` y encontrá `const C='fin-vN'`.
2. Subí el número en 1 (`fin-v3` -> `fin-v4`).
3. Verificá que el array de `cache.addAll([...])` incluya todos los archivos de la app: `./`, `index.html`, `manifest.json`, `icon.svg`. Si hay archivos nuevos en la raíz que la app usa, avisá.
4. Mostrá el diff y proponé un mensaje de commit: `chore: bump cache fin-vN`.
5. No hagas commit ni push sin que el usuario lo pida.
