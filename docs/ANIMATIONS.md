# Animaciones

Todo vive en `src/lib/animations/`. Las **animaciones de entrada** (`data-animate`) son **CSS + IntersectionObserver**
(sin GSAP), para que el contenido nunca espere a descargar una librería. **GSAP** solo se usa para el **parallax** y
animaciones imperativas; impórtalo siempre desde `@lib/animations`, nunca desde `gsap` directamente.

```
src/lib/animations/
├── motion.ts        # MOTION_QUERIES, prefersReducedMotion() (sin dependencias)
├── reveal.ts        # Entradas data-animate: CSS + IntersectionObserver (sin GSAP)
├── presets.ts       # Nombres de presets (los estados CSS están en src/styles/base.css)
├── gsap.ts          # Registro de plugins (ScrollTrigger) y defaults
├── declarative.ts   # Parallax data-parallax (GSAP)
├── loader.ts        # loadAnimations(): descarga GSAP solo si hay parallax y movimiento permitido
└── index.ts         # Barrel
```

El componente `src/components/layout/Animations.astro` (incluido en el `<head>` del layout base) inicializa todo:

1. `initReveal()` (≈2 KB): revela al entrar en pantalla (top 88%).
2. `initSkeletons()` (ver `DESIGN_SYSTEM.md` → Skeletons).
3. Tras el evento `load`, `loadAnimations()` descarga GSAP en su **propio chunk** para el parallax. No se descarga
   con `prefers-reduced-motion: reduce` ni en páginas sin `data-parallax`.

Las de **carga** (`data-animate-trigger="load"`, hoy sin uso: la primera pantalla no se anima) son **CSS puro**: arrancan en el primer pintado, sin esperar al JS.
Su retraso y cascada salen de los atributos mediante reglas generadas en `base.css` (`--reveal-base`,
`--reveal-step`, `--reveal-i`). Valores soportados en CSS: `delay` en pasos de 0.05 s hasta 1 s, `stagger` de 0.01
a 0.15 s y hasta 12 hijos. Para las de scroll, `reveal.ts` además fija `--reveal-delay` exacto en línea.

## Uso declarativo (recomendado)

> **Regla:** los **títulos** y el contenido de la **primera pantalla** (hero, cabecera de cada página) **no se
> animan**: se ven desde el primer pintado. Anima solo bloques que aparecen al hacer scroll, y solo con
> `opacity` y `transform` (los únicos baratos de animar). Nada de `filter: blur` ni animar tamaños/colores.

```astro
<ul data-animate="fade-up" data-animate-stagger="0.08">
  <li>Se anima</li>
  <li>en cascada</li>
</ul>

<div data-parallax="0.12">Fondo con parallax</div>
```

| Atributo                | Valores                         | Por defecto        |
| ----------------------- | ------------------------------- | ------------------ |
| `data-animate`          | nombre de preset                | —                  |
| `data-animate-trigger`  | `scroll` · `load`               | `scroll` (top 88%) |
| `data-animate-delay`    | segundos                        | `0`                |
| `data-animate-duration` | segundos                        | `0.6`              |
| `data-animate-stagger`  | segundos (anima hijos directos) | —                  |
| `data-parallax`         | intensidad 0–1                  | `0.15`             |
| `data-parallax-trigger` | selector CSS del disparador     | el propio elemento |

## Presets

| Preset        | Estado inicial          |
| ------------- | ----------------------- |
| `fade-in`     | opacidad 0              |
| `fade-up`     | opacidad 0, y +16px     |
| `fade-down`   | opacidad 0, y −16px     |
| `slide-left`  | opacidad 0, x +24px     |
| `slide-right` | opacidad 0, x −24px     |
| `scale-in`    | opacidad 0, escala 0.96 |

Parallax: la capa `data-parallax` lleva `will-change-transform` (en `SceneBackground`) para que GSAP la mueva
en la GPU sin repintar la foto; sin ello, volver arriba rápido provocaba frames de ~200 ms.

(`blur-in` se eliminó: animar `filter: blur` sobre textos grandes repinta cada frame y causaba lag al iniciar.)

Para añadir uno: nueva clave en `presets.ts` (tipado en `PresetName`) **y** su regla
`[data-animate='<clave>'] { --reveal-from: …; }` en `src/styles/base.css`.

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

- Un script inline añade `motion-pending` a `<html>` → `[data-animate]` parte de su estado inicial
  (opacidad 0 + desplazamiento) y `data-revealed="in"` lo lleva al final con una transición.
- Al terminar, `data-revealed="done"` retira los estilos de entrada para que los hovers CSS sigan funcionando.
- Con `prefers-reduced-motion: reduce` no se oculta nada, no hay parallax ni se descarga GSAP.
- Si el JS falla, una animación CSS de respaldo muestra el contenido a los 3s (`base.css`).
- Las transiciones de hover son CSS (`glass-interactive`, 180–320ms).

## View Transitions entre páginas

Transiciones **nativas entre documentos** (`@view-transition { navigation: auto; }` en `src/styles/base.css`):
sin JavaScript ni router; cada página carga sus scripts con normalidad.

- `root`: fundido con un ligero desplazamiento vertical (200 ms salida / 360 ms entrada).
- La cabecera tiene `view-transition-name: site-header`, así no "parpadea" al cambiar de página.
- Los títulos de noticia usan `view-transition-name: news-<slug>` en la card y en el `<h1>` del artículo
  (`PageLayout` → prop `headingTransition`), por lo que el título "viaja" de la lista al artículo.
  Ese `<h1>` no lleva `data-animate` para no competir con la transición.
- Con `prefers-reduced-motion` se desactivan. Navegadores sin soporte navegan sin animación.
