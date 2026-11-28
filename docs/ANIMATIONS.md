# Animaciones (GSAP)

Todo vive en `src/lib/animations/`. Importa siempre desde `@lib/animations`, nunca desde `gsap` directamente,
para que los plugins se registren una sola vez y se apliquen los valores por defecto.

```
src/lib/animations/
├── gsap.ts          # Registro de plugins (ScrollTrigger), defaults, MOTION_QUERIES, prefersReducedMotion()
├── presets.ts       # Presets de entrada (fade-up, blur-in…)
├── declarative.ts   # Motor data-animate / data-parallax
└── index.ts         # Barrel
```

El componente `src/components/layout/Animations.astro` (incluido en el `<head>` del layout base) inicializa todo.
Lo hace con `loadAnimations()` (`src/lib/animations/loader.ts`): GSAP va en su **propio chunk** y se importa bajo
demanda; con `prefers-reduced-motion: reduce` **no se descarga**. Las constantes `MOTION_QUERIES` /
`prefersReducedMotion` viven en `motion.ts` (sin dependencias), para usarlas sin arrastrar GSAP.

## Uso declarativo (recomendado)

```astro
<h1 data-animate="blur-in" data-animate-trigger="load" data-animate-delay="0.2">
  Título
</h1>

<ul data-animate="fade-up" data-animate-stagger="0.08">
  <li>Se anima</li>
  <li>en cascada</li>
</ul>

<div data-parallax="0.12">Fondo con parallax</div>
```

| Atributo                | Valores                         | Por defecto           |
| ----------------------- | ------------------------------- | --------------------- |
| `data-animate`          | nombre de preset                | —                     |
| `data-animate-trigger`  | `scroll` · `load`               | `scroll` (top 88%)    |
| `data-animate-delay`    | segundos                        | `0`                   |
| `data-animate-duration` | segundos                        | `0.8` (defaults GSAP) |
| `data-animate-stagger`  | segundos (anima hijos directos) | —                     |
| `data-parallax`         | intensidad 0–1                  | `0.15`                |
| `data-parallax-trigger` | selector CSS del disparador     | el propio elemento    |

## Presets

| Preset        | Estado inicial                 |
| ------------- | ------------------------------ |
| `fade-in`     | opacidad 0                     |
| `fade-up`     | opacidad 0, y +24px            |
| `fade-down`   | opacidad 0, y −24px            |
| `slide-left`  | opacidad 0, x +36px            |
| `slide-right` | opacidad 0, x −36px            |
| `scale-in`    | opacidad 0, escala 0.96        |
| `blur-in`     | opacidad 0, blur 12px, y +12px |

Para añadir uno: nueva clave en `presets.ts` → disponible en `data-animate` y tipado en `PresetName`.

## Uso imperativo

Para animaciones a medida (timelines, interacciones), en un `<script>` de un componente:

```astro
<script>
  import { gsap, MOTION_QUERIES } from '@lib/animations';

  const mm = gsap.matchMedia();
  mm.add(MOTION_QUERIES.ok, () => {
    gsap.timeline().from('.mi-elemento', { y: 20, autoAlpha: 0 });
  });
</script>
```

Envuelve **siempre** el movimiento en `MOTION_QUERIES.ok` (o comprueba `prefersReducedMotion()`).

## Anti-parpadeo y accesibilidad

- Un script inline añade `motion-pending` a `<html>` → `[data-animate]` queda con `visibility: hidden`
  hasta que GSAP lo anima (sin flash de contenido).
- Con `prefers-reduced-motion: reduce` no se oculta nada, no hay parallax y todo aparece al instante.
- Si el JS falla, una animación CSS de respaldo muestra el contenido a los 3s (`base.css`).
- Las transiciones de hover son CSS (`glass-interactive`, 180–320ms), no GSAP.
- Al terminar, cada tween limpia `transform`, `filter` y `opacity` inline (`clearProps`) para que los hovers
  CSS sigan funcionando. `visibility` se conserva.

## View Transitions entre páginas

Transiciones **nativas entre documentos** (`@view-transition { navigation: auto; }` en `src/styles/base.css`):
sin JavaScript ni router; cada página carga sus scripts con normalidad.

- `root`: fundido con un ligero desplazamiento vertical (200 ms salida / 360 ms entrada).
- La cabecera tiene `view-transition-name: site-header`, así no "parpadea" al cambiar de página.
- Los títulos de noticia usan `view-transition-name: news-<slug>` en la card y en el `<h1>` del artículo
  (`PageLayout` → prop `headingTransition`), por lo que el título "viaja" de la lista al artículo.
  Ese `<h1>` no lleva `data-animate` para no competir con la transición.
- Con `prefers-reduced-motion` se desactivan. Navegadores sin soporte navegan sin animación.
