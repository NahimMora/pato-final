# Pato Final — plataforma para el final de Patología

Mapas conceptuales, láminas macro/micro (imágenes de los repasos y clases de la Dra. Ortiz), simulador de imágenes, preguntas (reales de finales y generadas), cronograma con repaso espaciado y fichas para ChatGPT. Tres apuntes PDF imprimibles (uno por ERA).

- Vite + React + TypeScript, sitio estático en GitHub Pages.
- Contenido en `src/data/era1.ts`, `era2.ts`, `era3.ts`; imágenes seleccionadas en `public/img/` (`npm run imgs` las genera desde las carpetas fuente locales, que no se suben).
- `npm run check` verifica referencias, imágenes y preguntas. `npm run pdf` genera `public/pdf/` (requiere `npm run dev`).
- Progreso solo en el dispositivo (localStorage), con exportación e importación.
