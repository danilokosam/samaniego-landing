# Componentes

Catálogo de componentes con sus props. Las capas van de abajo arriba: `ui` → `blocks` → `layout`/`sections` → `pages`.
Para combinar clases usa `class:list` de Astro (no hace falta `clsx`/`cn`).

## UI primitivos — `src/components/ui/`

Importables desde el barrel: `import { GlassPanel, Button, Icon } from '@components/ui';`

| Componente    | Props principales                                                                                                                   | Notas                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `GlassPanel`  | `as` (cualquier etiqueta), `variant` `default·subtle·strong`, `radius` `frame·panel·card`, `padding` `none·sm·md·lg`, `interactive` | Polimórfico; acepta los atributos de la etiqueta elegida.                   |
| `Button`      | `variant` `primary·glass·ghost`, `size` `sm·md·lg`, `href`, `type`, `fullWidth`; slots `icon-start`, `icon-end`                     | `<a>` si hay `href`, si no `<button>`. El icono final se desplaza en hover. |
| `IconButton`  | `icon`, `label` (obligatorio), `href`, `variant` `glass·ghost`, `size` `sm·md`                                                      | `label` se usa como `aria-label` y `title`.                                 |
| `Icon`        | `name: IconName`, `size` (20), `strokeWidth` (1.75), `label`, `fill`, `class`                                                       | Decorativo salvo que reciba `label`.                                        |
| `Rating`      | `value`, `count`, `max` (5)                                                                                                         | Estrella `star` + texto accesible.                                          |
| `Eyebrow`     | `tone` `gold·muted·blue`, `icon`                                                                                                    | Mayúsculas, 12px, tracking 0.12em.                                          |
| `PanelHeader` | `title`, `as` `h2·h3·h4`, `size` `sm·md`, `actionLabel`, `actionHref`, `actionIcon`                                                 | Título + "Ver todo" o flecha.                                               |
| `Avatar`      | `name`, `src` (`ImageMetadata` o URL), `size` (40)                                                                                  | Sin `src` muestra iniciales.                                                |

### Iconos

Los iconos se registran en `src/lib/icons.ts` (Lucide). Para usar uno nuevo:

1. Impórtalo de `@lucide/astro` y añádelo al objeto `icons` con un nombre en kebab-case.
2. Úsalo: `<Icon name="nuevo-icono" />`. El nombre queda tipado (`IconName`), así que también se puede
   referenciar desde `src/data`.

## Layout — `src/components/layout/`

| Componente        | Descripción                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `Animations`      | Inicializa GSAP + anti-parpadeo. Va una vez en el `<head>` (BaseLayout).                                                                   |
| `Seo`             | `title`, `description`, `image`, `noindex`. Defaults en `src/config/site.ts`. Canonical/OG absolutos si `site` está en `astro.config.mjs`. |
| `BrandMark`       | Logo (símbolo dorado + nombre en serif). `href`.                                                                                           |
| `SiteHeader`      | Marca + nav por iconos + búsqueda + menú/perfil (popover nativo). `activeHref`. En mobile la nav pasa a 2ª fila con scroll.                |
| `NavItem`         | `label`, `href`, `icon`, `active`. Estado activo vía `data-active` (fondo azul, borde, glow).                                              |
| `SceneBackground` | `image?`, `alt`, `parallax` (0.08). Imagen hero optimizada o, sin imagen, `DuskScene`. Incluye scrims de legibilidad.                      |
| `SiteFooter`      | Marca, `footerLinks`, copyright.                                                                                                           |

## Layouts — `src/layouts/`

| Layout       | Props                                                            | Notas                                                        |
| ------------ | ---------------------------------------------------------------- | ------------------------------------------------------------ |
| `BaseLayout` | `title`, `description`, `image`, `noindex`, `class`; slot `head` | `<head>` completo, estilos globales, animaciones, skip link. |

## Arte — `src/components/art/`

Ilustraciones SVG decorativas generadas en build (cero JS).

| Componente  | Descripción                                                                        |
| ----------- | ---------------------------------------------------------------------------------- |
| `DuskScene` | Pueblo de montaña al anochecer (respaldo del hero). `seed` cambia la distribución. |

## Configuración — `src/config/site.ts`

`site` (nombre, título, descripción, idioma, OG), `mainNav`, `menuLinks`, `footerLinks`.
