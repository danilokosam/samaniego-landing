# Milestones

Cada milestone se entrega en uno o más commits con el prefijo `[Mx]`.
Estado: ✅ hecho · 🚧 en progreso · ⏳ pendiente

| #   | Milestone                     | Estado | Alcance                                                                         |
| --- | ----------------------------- | ------ | ------------------------------------------------------------------------------- |
| M0  | Setup del proyecto            | ✅     | Astro + TS strict + Bun, alias, Prettier, editorconfig, docs de arquitectura    |
| M1  | Design tokens + Tailwind      | ✅     | Tailwind v4, tokens del JSON, fuentes, estilos base, `DESIGN_SYSTEM.md`         |
| M2  | Base de animaciones (GSAP)    | ✅     | GSAP + ScrollTrigger, presets, `data-animate`, soporte `prefers-reduced-motion` |
| M3  | Componentes UI base           | ✅     | GlassPanel, Button, IconButton, Icon (Lucide), Rating, Eyebrow, PanelHeader     |
| M4  | Layout y navegación           | ✅     | BaseLayout (SEO/head), SiteHeader, NavItem, fondo inmersivo                     |
| M5  | Secciones de la landing       | ✅     | Hero, panel de experiencias, clima, mapa, barra de acciones, datos tipados      |
| M6  | Responsive + a11y + animación | ✅     | Ajustes mobile/tablet, foco, contraste, animaciones de entrada y hover          |
| M7  | Pulido y producción           | ⏳     | SEO/OG, robots/sitemap, rendimiento de imágenes, README final                   |

## Registro

### M0 — Setup del proyecto ✅

- Scaffold de Astro 7 (template minimal) con TypeScript strict.
- Scripts con `bunx --bun astro …` (Astro 7 exige Node ≥ 22.23.4).
- TypeScript fijado en v6 (`@astrojs/check` aún no soporta TS 7).
- Alias de importación, Prettier (+ plugin Astro), `.editorconfig`, `.gitattributes`.
- `docs/ARCHITECTURE.md`, `docs/MILESTONES.md`, `AGENTS.md` / `CLAUDE.md`.

### M1 — Design tokens + Tailwind ✅

- Tailwind CSS v4 vía `@tailwindcss/vite` (config CSS-first, sin `tailwind.config`).
- `src/styles/tokens.css`: paleta del JSON (paleta por defecto de Tailwind desactivada), tipografía
  fluida, radios, sombras, blur y easing como `@theme`.
- `src/styles/utilities.css`: `glass`, `glass-subtle`, `glass-strong`, `glass-interactive`, `eyebrow`,
  `scrim-*`, `bg-primary-gradient`.
- `src/styles/base.css`: base oscura, foco visible, reduced motion.
- Fuentes auto-hospedadas: Cormorant Garamond Variable + Inter Variable (`@fontsource-variable`).
- `docs/DESIGN_SYSTEM.md` + `docs/design-system.json` (fuente original).
- Prettier con `prettier-plugin-tailwindcss` (ordena clases).

### M2 — Base de animaciones (GSAP) ✅

- GSAP + ScrollTrigger registrados en `src/lib/animations/gsap.ts` con defaults (0.8s, `power3.out`).
- Presets tipados (`presets.ts`) y motor declarativo `data-animate` / `data-parallax` (`declarative.ts`).
- `Animations.astro`: inicialización + anti-parpadeo (`motion-pending`) con respaldo CSS.
- `prefers-reduced-motion` respetado vía `gsap.matchMedia()`.
- `docs/ANIMATIONS.md`.

### M3 — Componentes UI base ✅

- `src/components/ui/`: `GlassPanel` (polimórfico), `Button`, `IconButton`, `Icon`, `Rating`, `Eyebrow`,
  `PanelHeader`, `Avatar` + barrel `index.ts`.
- Registro de iconos Lucide tipado en `src/lib/icons.ts` (`@lucide/astro`).
- `docs/COMPONENTS.md`.

### M4 — Layout y navegación ✅

- `BaseLayout` con SEO (`Seo.astro`: meta, Open Graph, Twitter), skip link y animaciones.
- `src/config/site.ts` (identidad + navegación) y `src/types` (tipos compartidos; alias `@/types`).
- `SiteHeader` (nav por iconos con estado activo, menú con `popover` nativo), `NavItem`, `BrandMark`, `SiteFooter`.
- `SceneBackground` + `DuskScene`: ilustración SVG procedural de respaldo mientras no haya imagen hero.

### M5 — Secciones de la landing ✅

- Contenido tipado en `src/data/home.ts` (**contenido de ejemplo**: reemplazar por datos reales).
- Tipos de dominio en `src/types` (`Hero`, `Experience`, `Weather`, `MapPreview`, `ActionItem`).
- Bloques: `ExperienceItem`, `WeatherCard`, `MapCard`, `ActionCard`; UI: `Thumbnail`; arte: `MapIllustration`.
- Secciones: `HeroIntro`, `ExperiencesPanel`, `DestinationSidebar`, `ActionBar`.
- Composición responsive: rejilla de 12 columnas en desktop (cabe en 1920×1080), apilado en mobile/tablet.
- Animaciones de entrada con `data-animate`; `clearProps` para no bloquear los hovers CSS.

### M6 — Responsive + a11y + animación ✅

- Verificado en 390, 820, 1024, 1440 y 1920 px (sin overflow horizontal; desktop cabe en 1920×1080).
- Nav: la fila de iconos pasa a 2ª fila con scroll por debajo de `lg`; estado activo en cliente (`src/lib/nav`).
- Menú: anclado a su botón con CSS anchor positioning (con respaldo) y transición de entrada/salida.
- `MobileCta`: acción principal fija en mobile/tablet tras pasar el hero (oculta e `inert` cuando no aplica).
- Contraste AA del texto blanco sobre el gradiente primario; scroll suave con `scroll-padding`.
- Comprobado: con `prefers-reduced-motion` no se oculta nada; sin él, todo termina visible y sin transforms inline.
