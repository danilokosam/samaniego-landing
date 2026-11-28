# Arquitectura

Landing page construida con **Astro 7 + TypeScript (strict)**, **Tailwind CSS v4** y **GSAP**.
Gestor de dependencias y runtime: **Bun** (los scripts ejecutan Astro con `bunx --bun astro`).

## Principios

1. **Separar contenido, presentación y comportamiento.** El texto y los datos viven en `src/data`,
   el markup en `src/components`, las animaciones en `src/lib/animations`.
2. **Tokens centralizados.** Ningún color, radio o sombra "mágico" dentro de los componentes:
   todo sale de `src/styles/tokens.css` (ver [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)).
3. **Componentes por capas.** `ui` (primitivos sin contenido) → `blocks` (piezas compuestas) →
   `sections` (secciones de página) → `pages`. Una capa solo importa de las capas inferiores.
4. **Zero-JS por defecto.** Astro renderiza HTML estático; solo se envía JS para animaciones
   e interacciones puntuales.
5. **Accesible y responsive primero**, efectos visuales después.

## Estructura de carpetas

```
.
├── docs/                    # Documentación del proyecto (empieza aquí)
│   ├── ARCHITECTURE.md      # Este archivo
│   ├── DEVELOPER.md         # Fuentes de datos, mapas, reseñas, noticias en tiempo real
│   ├── DESIGN_SYSTEM.md     # Referencia del sistema de diseño (resumen del JSON)
│   ├── COMPONENTS.md        # Catálogo de componentes y props
│   ├── HERO_PHOTO.md        # Cómo añadir y preparar la foto del hero
│   ├── ANIMATIONS.md        # Guía de animaciones con GSAP
│   ├── MILESTONES.md        # Plan de trabajo y estado
│   └── design-system.json   # Fuente original del sistema de diseño
├── scripts/                 # Utilidades de terminal (prepare-hero.ts)
├── tests/                   # unit/ (lógica) y dom/ (componentes/páginas) — ver TESTING.md
├── public/                  # Archivos servidos tal cual (favicon, robots.txt, og-image…)
└── src/
    ├── assets/              # Imágenes optimizadas por astro:assets
    ├── components/
    │   ├── art/             # Ilustraciones SVG originales (SamaniegoScene, MapIllustration)
    │   ├── ui/              # Primitivos reutilizables: GlassPanel, Button, Icon, Rating…
    │   ├── blocks/          # Piezas compuestas: ExperienceItem, WeatherCard, MapCard…
    │   ├── layout/          # Estructura global: SiteHeader, NavItem, SiteFooter
    │   └── sections/        # Secciones de la landing: Hero, ExperiencesPanel, ActionBar…
    ├── config/              # Configuración del sitio: metadatos, navegación, SEO
    ├── data/                # Contenido tipado (fácil de migrar a Content Collections / CMS)
    ├── layouts/             # Layouts de página (BaseLayout con <head>, fuentes, SEO)
    ├── lib/
    │   ├── animations/      # Setup de GSAP, presets y animaciones declarativas (data-animate)
    │   ├── nav/             # Navegación en cliente: estado activo, menú fijo, flecha de volver
    │   ├── maps/            # URLs de Google Maps y controlador de "Cómo llegar"
    │   ├── geolocation.ts   # Geolocalización del navegador como Promise
    │   ├── places/          # Google Places: ranking por reseñas y controlador de experiencias
    │   ├── weather/         # Open-Meteo y controlador de la tarjeta de clima
    │   ├── hero.ts          # Selección de la foto hero y plan de ampliación
    │   ├── news.ts          # Orden, categorías y formato de fecha de noticias
    │   ├── pagination.ts    # Paginación genérica
    │   ├── utils/           # Helpers puros (formatters…)
    │   └── icons.ts         # Registro de iconos Lucide (IconName)
    ├── pages/               # Rutas: index, noticias/[...page], noticias/[slug], fiestas, mapa, 404, robots.txt
    ├── styles/
    │   ├── global.css       # Punto de entrada: Tailwind + tokens + base + utilidades
    │   ├── tokens.css       # Design tokens (@theme de Tailwind v4)
    │   ├── base.css         # Reset/estilos base (body, focus, selección…)
    │   └── utilities.css    # Utilidades propias (@utility glass, text-eyebrow…)
    └── types/               # Tipos compartidos
```

## Alias de importación

Definidos en `tsconfig.json`:

| Alias           | Ruta               |
| --------------- | ------------------ |
| `@/*`           | `src/*`            |
| `@components/*` | `src/components/*` |
| `@layouts/*`    | `src/layouts/*`    |
| `@lib/*`        | `src/lib/*`        |
| `@data/*`       | `src/data/*`       |
| `@config/*`     | `src/config/*`     |
| `@styles/*`     | `src/styles/*`     |
| `@assets/*`     | `src/assets/*`     |
| `@/types`       | `src/types`        |

## Cómo crecer

- **Nuevo componente UI:** créalo en `src/components/ui/`, usa tokens/utilidades existentes y
  expón variantes vía props tipadas (`variant`, `size`…).
- **Nueva sección:** créala en `src/components/sections/`, alimenta su contenido desde
  `src/data/` y añádela a la página en `src/pages/`.
- **Nueva página:** añade un archivo en `src/pages/` envolviéndolo con `BaseLayout`.
- **Nueva animación:** añade un preset en `src/lib/animations/presets.ts` y úsalo con
  `data-animate="<preset>"` en el markup.
- **Nuevo token de diseño:** añádelo a `src/styles/tokens.css` **y** documéntalo en
  `docs/DESIGN_SYSTEM.md`.

## Rendimiento

- **Imágenes:** solo la foto del hero es `eager` + `fetchpriority="high"` (srcset con 1200w para móviles, calidad 72).
  El resto (tarjetas, destacada, carrusel) es `loading="lazy"` con calidad 70. No añadas `eager` fuera del hero.
- **Trabajo diferido:** `whenNearViewport(el, cb)` (`src/lib/dom/when-visible.ts`, IntersectionObserver) ejecuta
  peticiones o widgets solo cuando el elemento se acerca a la pantalla (p. ej. el clima de Open-Meteo).
  El carrusel también se activa así (autoplay y precarga de las fotos vecinas ±2 de la activa).
- **JS:** las entradas `data-animate` son CSS + IntersectionObserver (las de carga, CSS puro); GSAP solo se
  descarga tras `load` para el parallax, y nunca con movimiento reducido (ver `docs/ANIMATIONS.md`).
- **Scroll fluido:** nada que se mueva o anime debe usar `filter` (obliga a repintar en el hilo principal);
  oscurecer/aclarar se hace con una capa de `opacity`. La capa del parallax lleva `will-change-transform` para
  no repintar la foto al volver arriba. Lo que se anima solo (autoplay del carrusel) se **pausa fuera de
  pantalla** y con la pestaña oculta (IntersectionObserver + `visibilitychange`).
- **Skeletons:** fotos, mapas y clima muestran un skeleton mientras cargan (ver `docs/DESIGN_SYSTEM.md` §9).
- **Fuentes:** Playfair e Inter (latin) se precargan en `BaseLayout` (mejora el LCP ~1 s en 4G lenta).
- **Navegación:** `prefetch` de Astro (`prefetchAll`, estrategia `hover`) precarga las páginas internas.
- Los mapas de Google (`MapEmbed`) son `loading="lazy"` salvo en `/mapa`, donde son el contenido principal.

## Comandos

| Comando                | Acción                                       |
| ---------------------- | -------------------------------------------- |
| `bun install`          | Instala dependencias                         |
| `bun run dev`          | Servidor de desarrollo en `localhost:4321`   |
| `bun run build`        | Type-check (`astro check`) + build a `dist/` |
| `bun run preview`      | Sirve el build localmente                    |
| `bun run check`        | Solo type-check                              |
| `bun run test`         | Tests (Vitest)                               |
| `bun run format`       | Formatea con Prettier                        |
| `bun run format:check` | Verifica el formato                          |

> Astro 7 requiere Node ≥ 22.23.4. Para no depender de la versión de Node instalada,
> los scripts corren Astro sobre el runtime de Bun (`bunx --bun astro`).
