# Guía para agentes

Landing page **samaniego-landing**: Astro 7 + TypeScript strict + Tailwind v4 + GSAP, gestionada con **Bun**.

## Lee primero

- [`docs/DEVELOPER.md`](docs/DEVELOPER.md): fuentes de datos de cada card, mapas, reseñas y opciones de noticias.
- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md): colores, tipografía, glass, radios, sombras y motion.
  Consulta esto en lugar de recorrer los componentes.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): estructura de carpetas, capas, alias y cómo crecer.
- [`docs/COMPONENTS.md`](docs/COMPONENTS.md): catálogo de componentes y sus props.
- [`docs/ANIMATIONS.md`](docs/ANIMATIONS.md): cómo animar con GSAP (data-animate, presets, reduced motion).
- [`docs/TESTING.md`](docs/TESTING.md): cómo escribir y ejecutar tests (TDD: test primero).
- [`docs/SEO.md`](docs/SEO.md): metadatos, imagen para compartir, favicon e iconos.
- [`docs/MILESTONES.md`](docs/MILESTONES.md): qué está hecho y qué sigue.

## Reglas

- Usa siempre **Bun** (`bun install`, `bun add`, `bun run …`); nunca npm/yarn/pnpm.
- Astro corre sobre el runtime de Bun (`bunx --bun astro …`); no cambies los scripts a `astro` a secas.
- No hardcodees colores/radios/sombras: usa los tokens de `src/styles/tokens.css`. Si falta uno,
  añádelo ahí y documéntalo en `docs/DESIGN_SYSTEM.md`.
- Contenido en `src/data/`, no dentro de los componentes.
- Respeta las capas: `ui` → `blocks` → `sections` → `pages`.
- Toda animación debe respetar `prefers-reduced-motion` (usa los helpers de `src/lib/animations`).
- Commits con prefijo del milestone: `[M3] feat: add GlassPanel component`.
- **TDD**: escribe el test antes que la implementación (`tests/unit`, `tests/dom`).
- Antes de commitear: `bun run build` (incluye check + tests) y `bun run format:check`.
- Cambios de rendimiento, scroll o primer pintado: verifícalos con Playwright (`bun run test:e2e`, o solo el
  spec afectado con `bun run test:e2e:only -- <spec>`). Ver `docs/TESTING.md`.
- `SITE_URL` (ver `.env.example`) activa canonical, OG absolutos y sitemap; no lo hardcodees. Si cambias la
  foto del hero, regenera la imagen para compartir (`bun run og:image`).
- Scripts con Playwright (`og:image`, e2e) corren en Node, no en el runtime de Bun (se cuelga).
- Las noticias (`src/data/news.ts`) y las reseñas de `src/data/places.ts` son de ejemplo. Todo dato ficticio
  debe ir marcado (`sample: true` + nota visible); nunca lo presentes como real (clima siempre real).
- Fotos: solo con licencia que permita uso comercial (ver `docs/HERO_PHOTO.md`).

## Servidor de desarrollo

```
bunx --bun astro dev --background   # arranca en segundo plano
bunx --bun astro dev status | logs | stop
```

Documentación de Astro: https://docs.astro.build
