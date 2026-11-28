# Componentes

Catálogo de componentes con sus props. Las capas van de abajo arriba: `ui` → `blocks` → `layout`/`sections` → `pages`.
Para combinar clases usa `class:list` de Astro (no hace falta `clsx`/`cn`).

## UI primitivos — `src/components/ui/`

Importables desde el barrel: `import { GlassPanel, Button, Icon } from '@components/ui';`

| Componente    | Props principales                                                                                                                    | Notas                                                                                                                                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GlassPanel`  | `as` (cualquier etiqueta), `variant` `default·subtle·strong`, `radius` `frame·panel·card`, `padding` `none·sm·md·lg`, `interactive`  | Polimórfico; acepta los atributos de la etiqueta elegida.                                                                                                                                                                               |
| `Button`      | `variant` `primary·glass·ghost·outline·outline-dark`, `size` `sm·md·lg`, `href`, `type`, `fullWidth`; slots `icon-start`, `icon-end` | Planos con esquinas de 10px (`rounded-button`): `primary` sólido papel claro, `glass` secundario con borde fino; `active:scale-[0.97]`. `<a>` si hay `href`, si no `<button>`. Iconos con ajuste óptico; el final se desplaza en hover. |
| `IconButton`  | `icon`, `label` (obligatorio), `href`, `variant` `glass·ghost`, `size` `sm·md`                                                       | `label` se usa como `aria-label` y `title`.                                                                                                                                                                                             |
| `Icon`        | `name: IconName`, `size` (20), `strokeWidth` (1.75), `label`, `fill`, `class`                                                        | Decorativo salvo que reciba `label`.                                                                                                                                                                                                    |
| `Rating`      | `value`, `count`, `max` (5)                                                                                                          | Estrella `star` + texto accesible.                                                                                                                                                                                                      |
| `Eyebrow`     | `tone` `gold·muted·blue`, `icon`                                                                                                     | Mayúsculas, 12px, tracking 0.12em.                                                                                                                                                                                                      |
| `PanelHeader` | `title`, `as` `h2·h3·h4`, `size` `sm·md`, `actionLabel`, `actionHref`, `actionIcon`                                                  | Título + "Ver todo" o flecha.                                                                                                                                                                                                           |
| `Avatar`      | `name`, `src` (`ImageMetadata` o URL), `size` (40)                                                                                   | Sin `src` muestra iniciales. Hoy no se usa (sitio sin perfiles).                                                                                                                                                                        |
| `Thumbnail`   | `image?`, `alt`, `icon`, `tone` `gold·blue·dusk`, `size` (76)                                                                        | ~1:1, `rounded-thumb`, `object-cover`. Sin imagen: degradado + icono.                                                                                                                                                                   |
| `Pagination`  | `currentPage`, `lastPage`, `baseUrl`                                                                                                 | Anterior/siguiente + números con elipsis, `aria-current="page"`. No se muestra con 1 página. Usa `src/lib/pagination.ts`.                                                                                                               |
| `CardImage`   | `image: NewsImage`, `aspect`, `bleed`, `sizes`                                                                                       | Foto superior de una card con crédito enlazado en la esquina.                                                                                                                                                                           |
| `PhotoCredit` | `author`, `license`, `url`                                                                                                           | "Foto: autor · licencia" con enlace a la fuente.                                                                                                                                                                                        |

### Iconos

Los iconos se registran en `src/lib/icons.ts` (Lucide). Para usar uno nuevo:

1. Impórtalo de `@lucide/astro` y añádelo al objeto `icons` con un nombre en kebab-case.
2. Úsalo: `<Icon name="nuevo-icono" />`. El nombre queda tipado (`IconName`), así que también se puede
   referenciar desde `src/data`.

## Layout — `src/components/layout/`

| Componente        | Descripción                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Animations`      | Inicializa GSAP + anti-parpadeo. Va una vez en el `<head>` (BaseLayout).                                                                                                         |
| `Seo`             | `title`, `description`, `image`, `noindex`. Defaults en `src/config/site.ts`. Canonical/OG absolutos si `site` está en `astro.config.mjs`.                                       |
| `BrandMark`       | Logo (símbolo dorado + nombre en serif). `href`.                                                                                                                                 |
| `SiteHeader`      | Marca + nav por iconos + menú (popover nativo). `activeHref` marca la sección actual. Por debajo de `lg` la nav pasa a 2ª fila con scroll.                                       |
| `NavItem`         | `label`, `href`, `icon`, `active`. Estado activo vía `data-active` (fondo azul, borde, glow).                                                                                    |
| `SceneBackground` | `image?` (por defecto la de `src/config/hero.ts`), `alt`, `parallax`. Foto con filtro oscuro o, sin foto, `SamaniegoScene`. Incluye scrims.                                      |
| `BackLink`        | `href`, `label`                                                                                                                                                                  | Flecha "Volver a …" de las subrutas: usa `history.back()` si se llegó desde el sitio; si no, va a `href` (ruta padre). Lógica en `src/lib/nav/back.ts`. |
| `SiteFooter`      | Marca, `footerLinks`, copyright.                                                                                                                                                 |
| `MobileCta`       | `label`, `href`, `description`, `watch`, `hideWhen` (selectores). CTA fijo < lg que aparece al pasar `watch` y se oculta si `hideWhen` es visible; `inert` mientras está oculto. |

## Bloques — `src/components/blocks/`

Piezas compuestas que reciben un objeto de datos tipado (ver `src/types`).

| Componente       | Props (tipo)                     | Descripción                                                                                                                                                                                                                                                                                                               |
| ---------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Carousel`       | `items: GalleryImage[]`, `label` | Carrusel 3D _coverflow_: autoplay 5 s, clic en la imagen = pausa/reanuda, arrastre (ratón/táctil), flechas, puntos, teclado, botón de pausa; sin autoplay con reduced motion; se pausa solo fuera de pantalla o con la pestaña oculta. Crédito (autor · licencia · fuente) bajo cada foto. Lógica: `src/lib/carousel.ts`. |
| `ExperienceItem` | `PlaceSummary` + `template`      | Thumbnail por icono, categoría, nombre y —solo con datos de Google— valoración y reseña. `template` genera la plantilla con `data-field` para el cliente.                                                                                                                                                                 |
| `WeatherCard`    | `title`, `data-*`                | Clima real de Samaniego (Open-Meteo, en cliente) con icono WMO; marcadores hasta cargar y aviso si falla. Cita la fuente.                                                                                                                                                                                                 |
| `MapCard`        | `MapPreview` + `data-*`          | Vista previa de mapa oscura con ruta y pins (`MapIllustration`).                                                                                                                                                                                                                                                          |
| `NewsCard`       | `NewsItem` + `headingLevel`      | Categoría con icono, fecha (`<time>`), título y descripción. Solo lectura.                                                                                                                                                                                                                                                |
| `ActionCard`     | `ActionItem` + `id`, `stacked`   | Tarjeta glass interactiva. `stacked` apila icono/texto en mobile.                                                                                                                                                                                                                                                         |

## Secciones — `src/components/sections/`

| Sección              | Props                                | Descripción                                                                                             |
| -------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `HeroIntro`          | `Hero`                               | Eyebrow, título display, ubicación, descripción y 2 botones.                                            |
| `ExperiencesPanel`   | `items` (respaldo), `limit`, `title` | Respaldo de OpenStreetMap en servidor; con API key, ranking de Google Places en cliente con atribución. |
| `DestinationSidebar` | `map`                                | Clima + mapa apilados (2 columnas en tablet).                                                           |
| `ActionBar`          | `actions`, `primary`                 | Atajos (noticias, restaurantes) + acción principal (cómo llegar).                                       |

La página (`src/pages/index.astro`) solo compone secciones y les pasa datos de `src/data/home.ts`.

## Layouts — `src/layouts/`

| Layout       | Props                                                                                                                                     | Notas                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `PageLayout` | SEO + `back` (flecha de volver), `headingTransition`, `heading`, `eyebrow`, `eyebrowIcon`, `intro`, `activeHref`; slots default y `after` | Páginas internas: marco con escena corta, cabecera y título. |
| `BaseLayout` | `title`, `description`, `image`, `noindex`, `class`; slot `head`                                                                          | `<head>` completo, estilos globales, animaciones, skip link. |

## Arte — `src/components/art/`

Ilustraciones SVG decorativas generadas en build (cero JS).

| Componente       | Descripción                                                                                                                                                            |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SamaniegoScene` | Ilustración original y animada de Samaniego (parroquia, parque, estadio, montañas, terrazas, carretera con tráfico). Determinista; animaciones off con reduced motion. |

## Configuración — `src/config/site.ts`

`site` (nombre, título, descripción, idioma, OG), `mainNav`, `menuLinks`, `footerLinks`.
