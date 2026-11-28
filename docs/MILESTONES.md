# Milestones

Cada milestone se entrega en uno o más commits con el prefijo `[Mx]`.
Estado: ✅ hecho · 🚧 en progreso · ⏳ pendiente

| #   | Milestone                     | Estado | Alcance                                                                          |
| --- | ----------------------------- | ------ | -------------------------------------------------------------------------------- |
| M0  | Setup del proyecto            | ✅     | Astro + TS strict + Bun, alias, Prettier, editorconfig, docs de arquitectura     |
| M1  | Design tokens + Tailwind      | ✅     | Tailwind v4, tokens del JSON, fuentes, estilos base, `DESIGN_SYSTEM.md`          |
| M2  | Base de animaciones (GSAP)    | ✅     | GSAP + ScrollTrigger, presets, `data-animate`, soporte `prefers-reduced-motion`  |
| M3  | Componentes UI base           | ✅     | GlassPanel, Button, IconButton, Icon (Lucide), Rating, Eyebrow, PanelHeader      |
| M4  | Layout y navegación           | ✅     | BaseLayout (SEO/head), SiteHeader, NavItem, fondo inmersivo                      |
| M5  | Secciones de la landing       | ✅     | Hero, panel de experiencias, clima, mapa, barra de acciones, datos tipados       |
| M6  | Responsive + a11y + animación | ✅     | Ajustes mobile/tablet, foco, contraste, animaciones de entrada y hover           |
| M7  | Pulido y producción           | ✅     | SEO/OG, robots/sitemap, rendimiento de imágenes, README final                    |
| M8  | Testing                       | ✅     | Vitest + Container API + happy-dom + Testing Library; TDD desde aquí             |
| M9  | Portal del pueblo             | ✅     | Sin reservas: fuera Planear viaje, Hoteles, Guardados y perfil; nav y hero       |
| M10 | Noticias                      | ✅     | 20 noticias en array, NewsCard, `/noticias` paginado, últimas en el inicio       |
| M11 | Google Maps                   | ✅     | Mapa de Samaniego, página `/mapa`, navegación desde la ubicación del usuario     |
| M12 | Experiencias (Google Places)  | ✅     | Ranking por reseñas con Places API; respaldo con lugares de OpenStreetMap        |
| M13 | Foto hero + clima real        | ✅     | Pipeline de imagen (upscale + filtro oscuro), clima en vivo (Open-Meteo)         |
| M14 | Artículos de noticias         | ✅     | `/noticias/<slug>`, cards enlazadas, anterior/siguiente, test de enlaces rotos   |
| M15 | Menú fijo                     | ✅     | La navegación se queda fija arriba al hacer scroll (barra glass compacta)        |
| M16 | Experiencias sin API key      | ✅     | Reseñas de ejemplo (marcadas) ordenadas por ranking; Google queda opcional       |
| M17 | Ilustración animada           | ✅     | Escena original de Samaniego (parroquia, parque, estadio…) con animación sutil   |
| M18 | Documentación de desarrollo   | ✅     | `DEVELOPER.md`: fuentes de datos, mapas, reseñas, noticias en tiempo real        |
| M19 | Fiestas + UX de navegación    | ✅     | `/fiestas`, menú solo en móvil, View Transitions entre páginas                   |
| M20 | Navegación móvil + volver     | ✅     | Menú hamburguesa completo en móvil, imagen reencuadrada, flechas "Volver a…"     |
| M21 | Carrusel de fiestas           | ✅     | Coverflow 3D con autoplay, pausa al clic, arrastre; fotos CC con créditos        |
| M22 | Tipografía                    | ✅     | Titulares en Playfair Display (antes Cormorant), texto en Inter                  |
| M23 | Botones Liquid Glass          | ✅     | CTAs estilo iOS Liquid Glass con utilidades Tailwind v4 `@utility`               |
| M24 | Cards de vidrio esmerilado    | ✅     | Frosted glass + fondo de degradado fluido animado detrás de las cards            |
| M25 | Rediseño editorial            | ✅     | Paleta crepúsculo/papel/coral, hero con foto, fotos en cards, secciones alternas |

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

### M7 — Pulido y producción ✅

- `SITE_URL` (env) → `site` en `astro.config.mjs`: canonical, OG absolutos y `@astrojs/sitemap` (solo si existe).
- `robots.txt` generado en build (`src/pages/robots.txt.ts`) con la URL del sitemap cuando hay `site`.
- Página `404` con la misma estética; favicon con el símbolo de la marca; `public/og-image.png` (1200×630).
- README final con comandos, configuración y "dónde cambiar cada cosa".
- Peso del build: JS ≈ 45 KB gzip (GSAP + ScrollTrigger), CSS ≈ 8 KB gzip, HTML ≈ 21 KB gzip.

### M8 — Testing ✅

- Vitest con `getViteConfig` de Astro; `renderAstro()` (Container API → happy-dom → Testing Library).
- `bun run test` (Vitest corre con Node; Astro sigue en Bun). Los tests se ejecutan dentro de `bun run build`.
- `docs/TESTING.md`.

### M9 — Portal del pueblo ✅

- Tests primero (`tests/dom/home.test.ts`): sin reservas, sin perfil, nueva navegación y acciones.
- Fuera: Planear viaje, Hoteles, Guardados, avatar/perfil y búsqueda sin función.
- Nav: Inicio `/`, Noticias `/noticias`, Explorar `/#experiencias`, Mapa `/mapa`. Menú: Noticias, Cómo llegar, Contacto.
- Hero: "Ver noticias" + "Cómo llegar". Barra: Noticias, Restaurantes (Google Maps), Cómo llegar.

### M10 — Noticias ✅

- Tests primero: `tests/unit/pagination.test.ts`, `tests/unit/news.test.ts`, `tests/dom/news.test.ts`.
- 20 noticias de ejemplo en `src/data/news.ts` (tipo `NewsItem`); utilidades en `src/lib/news.ts`.
- Paginación genérica `src/lib/pagination.ts` + componente `Pagination`.
- `/noticias`, `/noticias/2…4` (6 por página) con `PageLayout`; `NewsCard` sin reacciones ni comentarios.
- Inicio: sección "Últimas noticias" (3 más recientes).

### M11 — Google Maps ✅

- Tests primero: `tests/unit/maps.test.ts`, `tests/unit/geolocation.test.ts`, `tests/dom/map.test.ts`,
  `tests/dom/directions.test.ts` (clics reales con user-event sobre el marcado de la página).
- `src/config/location.ts`: Samaniego y destinos (coordenadas de OpenStreetMap).
- `src/lib/maps/urls.ts`: embeds (Embed API con key / embed público sin key) y Maps URLs (navegación, búsqueda).
- `src/lib/geolocation.ts` + `src/lib/maps/directions.ts`: pedir ubicación, trazar ruta, abrir navegación.
- `/mapa` con destino, modo (carro/a pie), "Usar mi ubicación" e "Iniciar navegación en Google Maps".
- Tarjeta del inicio con Google Maps real; utilidad `map-dark`. Verificado en Chrome con geolocalización emulada.

### M12 — Experiencias (Google Places) ✅

- Tests primero: `tests/unit/places.test.ts` (ranking, reseñas, mapeo, búsqueda, carga del script) y
  `tests/dom/experiences.test.ts` (respaldo, sustitución en cliente, errores, sin key).
- `src/lib/places/`: `ranking.ts` (media bayesiana, mejor reseña positiva), `google.ts` (Maps JS + Places),
  `experiences.ts` (controlador que sustituye la lista clonando `<template>`).
- Consulta **en vivo** (una por carga): las políticas de Google no permiten guardar valoraciones/reseñas.
- Atribución "Google Maps" y autor de cada reseña. Sin key: lugares reales de OpenStreetMap sin notas.

### M13 — Foto hero + clima real ✅

- Tests primero: `tests/unit/weather.test.ts`, `tests/unit/hero.test.ts`, `tests/dom/weather.test.ts`.
- Clima en vivo con Open-Meteo (sin key): `src/lib/weather/`; se eliminó el clima inventado.
- Foto hero: detección automática (`src/config/hero.ts`), filtro oscuro por CSS, crédito en el pie,
  `bun run hero:prepare <foto>` (sharp: Lanczos3 + enfoque hasta 2560 px). Guía: `docs/HERO_PHOTO.md`.
- No se incluyó foto: no existe ninguna de Samaniego (Nariño) con licencia libre para uso comercial.
  Pipeline verificado con una foto CC0 de prueba (no commiteada).
- Imagen Open Graph regenerada con el contenido nuevo.

### M14 — Artículos de noticias ✅

- Tests primero: `tests/dom/news-detail.test.ts` y `tests/dom/links.test.ts` (ningún enlace interno da 404).
- Cada noticia tiene cuerpo (`body`) y página propia `/noticias/<slug>` con fecha, categoría,
  "Volver a noticias", noticia anterior/siguiente y "Más noticias" (misma categoría primero).
- `NewsCard` es clicable completa (enlace estirado) con "Leer noticia".

### M15 — Menú fijo ✅

- Tests primero: `tests/dom/sticky-header.test.ts` (IntersectionObserver simulado).
- `src/lib/nav/sticky-header.ts`: un sentinel al final del header activa `data-stuck`; el header pasa a
  `fixed` como barra glass (estilos `group-data-stuck:`) y el contenedor conserva su altura (sin saltos).
- En mobile la barra fija muestra solo navegación + menú. Se quitó `isolate` de los marcos para que la
  barra quede por encima del resto; `scroll-padding-top` ajustado para los anclajes.

### M16 — Experiencias sin API key ✅

- Decisión: por ahora no se usa la API de Google. No hay fuente gratuita de reseñas, así que los lugares
  reales de `src/data/places.ts` llevan **valoraciones y reseñas de ejemplo** (`sample: true`).
- El panel las ordena con el ranking bayesiano y muestra la nota visible "Valoraciones de ejemplo."
- Con `PUBLIC_GOOGLE_MAPS_API_KEY` la integración con Places sigue funcionando y oculta la nota.

### M17 — Ilustración animada de Samaniego ✅

- Tests primero: `tests/dom/scene.test.ts` (elementos icónicos, capas animadas, determinismo, fondo por defecto).
- `SamaniegoScene` sustituye a `DuskScene`: ilustración **original** (no derivada de fotos, sin problemas de
  derechos) con cordillera, terrazas de cultivo, parroquia de dos torres, parque con faroles, estadio con
  reflectores y carretera con tráfico.
- Animaciones CSS/SMIL sutiles (estrellas, nubes, niebla, ventanas, luna, carros); con
  `prefers-reduced-motion` se detienen y el tráfico se oculta. Imagen Open Graph regenerada.

### M18 — Documentación de desarrollo ✅

- `docs/DEVELOPER.md`: de dónde sale cada dato (real vs. ejemplo), cómo funcionan los mapas y la navegación,
  reseñas (ejemplo, Google Places y alternativas), opciones para noticias en tiempo real y checklist de publicación.
- README, AGENTS, ARCHITECTURE, DESIGN_SYSTEM y COMPONENTS actualizados.

### M19 — Fiestas y UX de navegación ✅

- Tests primero: `tests/dom/festivities.test.ts`, `tests/dom/navigation-ux.test.ts`.
- `/fiestas` y sección "Fiestas y tradiciones" en el inicio (`src/data/festivities.ts`, con fuentes):
  Concurso Departamental de Bandas Musicales (agosto, desde 1983) y Carnaval de Negros y Blancos (enero).
  Fiestas patronales pendientes de confirmar con una fuente fiable.
- "Explorar" → "Fiestas" en la navegación. Menú hamburguesa solo en móvil.
- View Transitions nativas entre páginas (cabecera estable, títulos de noticia que se transforman).

### M20 — Navegación móvil y flechas de volver ✅

- Tests primero: `tests/dom/mobile-nav.test.ts`, `tests/unit/back.test.ts`.
- Móvil: se quitó la fila de navegación con scroll; el menú hamburguesa tiene toda la navegación (iconos,
  página activa con `aria-current="page"`) y Contacto, y se cierra al elegir un enlace. Desde `md`, nav en línea.
- Imagen del pueblo reencuadrada en móvil (escena a 60svh con el texto debajo) y sin velo lateral.
- `BackLink` en subrutas (`/noticias`, `/noticias/2…`, artículos, `/fiestas`, `/mapa`): vuelve con el historial
  si se llegó desde el sitio; si no, a la ruta padre (`getParentRoute`).

### M21 — Carrusel de fiestas ✅

- Tests primero: `tests/unit/carousel.test.ts` (posiciones circulares, arrastre, licencias de la galería) y
  `tests/dom/carousel.test.ts` (autoplay, pausa al clic, botón de pausa, flechas, puntos, teclado, arrastre,
  reduced motion, créditos).
- `Carousel` (coverflow 3D) en `/fiestas` y en "Fiestas y tradiciones" del inicio.
- 7 fotos de Wikimedia Commons con licencia libre y crédito bajo cada imagen (`src/data/gallery.ts`).
  No se usaron fotos con copyright: citar al autor no da permiso de uso.

### M22 — Tipografía ✅

- Test: `tests/unit/fonts.test.ts`.
- Titulares: Cormorant Garamond → **Playfair Display** (serif editorial más legible y muy usada en noticias).
  Texto e interfaz: **Inter**. Tamaño `text-display` reajustado (`clamp(2.5rem, 5.2vw, 4.25rem)`, tracking −0.02em).

### M23 — Botones Liquid Glass ✅

- Test primero: `tests/dom/liquid-glass.test.ts`.
- Utilidades `liquid-glass`, `liquid-glass-light`, `liquid-glass-tint` (`@utility`, sin tailwind.config).
- `Button`: píldora translúcida con refracción (blur 24px + saturate 150%), borde especular, brillo interior,
  sombra ambiental, `hover:bg-white/25` / `hover:bg-blue/70` y `active:scale-[0.97]`; iconos con ajuste óptico.
  Props, `class` y atributos extra se mantienen; sigue sin JS. `bun run check` y `format:check` en verde.

### M24 — Cards de vidrio esmerilado ✅

- Test primero: `tests/dom/frosted-glass.test.ts`.
- `glass` / `glass-strong` rediseñadas como vidrio esmerilado (token `--blur-frost: 28px`): todas las cards lo heredan.
- `FluidBackdrop` detrás de "Últimas noticias", "Fiestas y tradiciones" y del contenido de las páginas internas.

### M25 — Rediseño editorial (inspirado en una web de viajes) ✅

Commits separados, cada uno probado y subido:

1. **Paginación móvil:** `‹ Página X de Y ›` en móvil; números desde `sm` (sin desborde).
2. **Carrusel solo en el inicio** (fuera de `/fiestas`).
3. **Paleta:** azul noche/crepúsculo, papel `#ecebe7` con texto `ink-dark`, coral `#e8836b` (token `gold` → `accent`).
4. **Hero editorial a pantalla completa** con foto de Samaniego (provisional, con crédito en el pie), cabecera
   superpuesta con CTA contorneado, índice `01 / 04` y lema; sin la animación (respaldo: ilustración estática).
5. **Fotos en cards** de noticias y fiestas (Openverse, licencias comerciales, crédito visible).
6. **Inicio en secciones:** hero → noticia destacada (papel) → últimas noticias → fiestas → "Vive Samaniego".

### M26 — Rendimiento, movimiento y botones ✅

- Carga diferida de imágenes, GSAP solo para parallax, skeletons (fotos, mapas, clima), fuentes precargadas,
  prefetch al pasar el ratón; entradas `data-animate` con CSS + IntersectionObserver.
- Sin animación en títulos/primera pantalla; lag tras scroll rápido corregido (carrusel pausado fuera de
  pantalla, sin `filter` animado, parallax con `will-change`). Tests e2e con Playwright.
- Botones planos con esquinas de 10px: CTA sólido papel claro, secundario con borde fino.

### M27 — SEO, favicon y tarjetas para compartir ✅

- Tests primero: `tests/dom/seo.test.ts`, `tests/unit/seo.test.ts`, `tests/unit/brand-assets.test.ts`,
  `tests/dom/sample-news.test.ts`.
- `Seo.astro`: imagen 1200×630 con tamaño, tipo y alt; `summary_large_image`; `max-image-preview:large`;
  `article` + foto propia en cada noticia; JSON-LD `WebSite` + `TouristDestination`.
- URL pública automática en Netlify/Vercel/Cloudflare (`resolveSiteUrl`) y aviso si falta.
- `bun run og:image` (Playwright) y `bun run icons` (sharp): favicon SVG/ICO, Apple, Android, manifest.
- Noticias marcadas `sample: true` con nota visible y "Noticia de ejemplo." en la tarjeta al compartir.
- Capturas en PC, tablet y móvil en `docs/images/` (README y `docs/SEO.md`).

## Próximos pasos sugeridos

- Revisar `docs/DEVELOPER.md` §7 (opciones para producción) y decidir fuentes.
- Conectar las noticias a una fuente real (recomendado: Sveltia/Decap CMS → ver `docs/DEVELOPER.md` §4).
- Reseñas reales (API key de Google) o quitar las valoraciones de ejemplo antes de publicar.
- Definir `SITE_URL` y desplegar (Vercel, Netlify, Cloudflare Pages: build `bun run build`, salida `dist/`).
- Opcional: foto propia del pueblo con `bun run hero:prepare` (ver `docs/HERO_PHOTO.md`).
- Más secciones o páginas siguiendo `docs/ARCHITECTURE.md` → "Cómo crecer".
