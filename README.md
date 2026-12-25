# Portfolio — Sebastián Rodrigo

Portfolio personal hecho con Vite + React + TypeScript y CSS clásico (sin Tailwind ni librerías de UI).

## Requisitos

- Node.js 20.19 o superior (o 22.12+)

## Cómo usarlo

```sh
npm install
npm run dev      # servidor de desarrollo
npm run build    # compila a dist/
npm run preview  # sirve la versión compilada
npm test         # pruebas (formato de fechas)
npm run lint
```

## Estructura

- `index.html` — idioma, título, descripción y fuente Archivo.
- `src/main.tsx` — punto de entrada; carga `reset.css` y después `grafito.css`.
- `src/App.tsx` — la página completa (Inicio, Resumen, Stack, Proyectos, Contacto).
- `src/data/portfolio.ts` — todo el contenido del sitio. Los componentes no guardan textos propios.
- `src/data/format-period.ts` — formato de los períodos de cada proyecto.
- `src/components/portfolio/` — botón, tarjeta, etiquetas, navbar, menú móvil, panel de detalle, pie.
- `src/hooks/` — `use-modal` (Escape, foco, bloqueo de scroll) y `use-active-section` (resaltado del menú).
- `src/grafito.css` — design system Grafito: tokens, tipografía, espaciado y componentes.
- `src/reset.css` — reset base (preflight de Tailwind CSS, licencia MIT) que `grafito.css` da por sentado.
- `public/` — la foto (`sebastian-godoy.jpg`) y el CV (`cv-sebastian-godoy.pdf`).

## Notas

- Los imports usan el alias `@/` → `src/` (configurado en `vite.config.ts` y `tsconfig.app.json`).
- Para cambiar la foto o el CV, reemplazá los archivos de `public/` conservando el nombre, o editá las rutas en `src/data/portfolio.ts`.
- No hay ícono de pestaña: agregá uno en `public/` y cambiá la línea `<link rel="icon" …>` de `index.html`.
