# Uzi Aguero — Portfolio

Portafolio estático construido con **Next.js**, **TypeScript** y **Bootstrap**.

## Estructura

- `src/data/` — Contenido tipado (perfil, proyectos, stack, extras y navegación).
- `src/components/` — Layout y secciones de la página.
- `src/hooks/` — Hook de tema claro/oscuro (`data-bs-theme`).
- `src/app/` — App Router, layout global y estilos.

## Despliegue

`next build` genera un export estático en `out/`, compatible con Vercel y GitHub Pages.
