# samaniego-landing

Portal de noticias y guía del municipio de **Samaniego (Nariño, Colombia)**, con estética
_glassmorphism_ premium, construido con
[Astro](https://astro.build) 7, TypeScript (strict), Tailwind CSS v4 y GSAP.

**Secciones:** inicio (clima en vivo, mapa, experiencias destacadas, últimas noticias), `/noticias` (paginado),
`/noticias/<slug>` (artículo), `/fiestas` (fiestas y tradiciones) y `/mapa` (cómo llegar con la ubicación del usuario).

![Inicio en PC](docs/images/inicio-pc.jpg)

| Móvil                                  | Tablet                                   | Al compartir el enlace                       |
| -------------------------------------- | ---------------------------------------- | -------------------------------------------- |
| ![Móvil](docs/images/inicio-movil.jpg) | ![Tablet](docs/images/inicio-tablet.jpg) | ![Tarjeta](docs/images/compartir-inicio.jpg) |

## Requisitos

- [Bun](https://bun.sh) ≥ 1.3 (gestor de dependencias **y** runtime: Astro corre con `bunx --bun`,
  así que no depende de la versión de Node instalada).

## Inicio rápido

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # type-check + build de producción en dist/
bun run preview  # sirve el build
```

| Comando                | Acción                                     |
| ---------------------- | ------------------------------------------ |
| `bun run dev`          | Servidor de desarrollo                     |
| `bun run build`        | check + tests + build estático en `dist/`  |
| `bun run preview`      | Sirve `dist/` localmente                   |
| `bun run check`        | Solo type-check                            |
| `bun run test`         | Tests (Vitest + Testing Library)           |
| `bun run hero:prepare` | Prepara la foto del hero                   |
| `bun run og:image`     | Genera la imagen para compartir (1200×630) |
| `bun run icons`        | Genera favicon, iconos y manifest          |
| `bun run test:e2e`     | Tests en navegador real (Playwright)       |
| `bun run format`       | Formatea con Prettier (+ orden de clases)  |
| `bun run format:check` | Verifica el formato                        |

## Configuración

Copia `.env.example` a `.env` (o define la variable en tu plataforma de despliegue):

```bash
SITE_URL=https://tu-dominio.com
PUBLIC_GOOGLE_MAPS_API_KEY=   # opcional
```

Con `SITE_URL` se activan la URL canónica, las URLs absolutas de Open Graph (**necesarias para que la
tarjeta al compartir muestre la imagen**), `sitemap-index.xml` y la línea `Sitemap:` de `robots.txt`.
En Netlify, Vercel y Cloudflare Pages se detecta sola si no la defines. Ver [`docs/SEO.md`](docs/SEO.md).

`PUBLIC_GOOGLE_MAPS_API_KEY` (opcional) activa la Maps Embed API oficial y las experiencias por reseñas
(Places API). Créala en Google Cloud, habilita _Maps Embed API_, _Maps JavaScript API_ y _Places API (New)_
y **restríngela por referrer HTTP** a tu dominio. Sin clave, el mapa y la navegación funcionan igual.

## Dónde cambiar cada cosa

| Quiero cambiar…                      | Archivo                                                    |
| ------------------------------------ | ---------------------------------------------------------- |
| Textos del hero y atajos             | `src/data/home.ts`                                         |
| Noticias                             | `src/data/news.ts`                                         |
| Ubicación y destinos del mapa        | `src/config/location.ts`                                   |
| Lugares de respaldo (sin API key)    | `src/data/places.ts`                                       |
| Nombre del sitio, SEO, navegación    | `src/config/site.ts`                                       |
| Imagen al compartir / favicon        | `bun run og:image` / `bun run icons` → ver `docs/SEO.md`   |
| Colores, tipografía, radios, sombras | `src/styles/tokens.css`                                    |
| Foto del hero                        | `bun run hero:prepare <foto>` → ver `docs/HERO_PHOTO.md`   |
| Iconos disponibles                   | `src/lib/icons.ts`                                         |
| Animaciones                          | atributos `data-animate` / `src/lib/animations/presets.ts` |

> Las **noticias** (`src/data/news.ts`) y las **reseñas de experiencias** (`src/data/places.ts`) son de ejemplo
> y se marcan como tal en pantalla (y, las noticias, también en la tarjeta al compartir). El clima es real (Open-Meteo). Con una API key de Google,
> las experiencias pasan a usar reseñas reales de Google Places.

## Documentación

- [Guía para desarrolladores](docs/DEVELOPER.md): **de dónde sale cada dato**, mapas, reseñas, noticias en tiempo real y **opciones para producción** (§7)
- [Arquitectura](docs/ARCHITECTURE.md): carpetas, capas, alias y cómo crecer
- [Sistema de diseño](docs/DESIGN_SYSTEM.md): referencia rápida de tokens y reglas visuales
- [Componentes](docs/COMPONENTS.md): catálogo y props
- [Animaciones](docs/ANIMATIONS.md): GSAP, `data-animate`, reduced motion
- [Testing](docs/TESTING.md): TDD con Vitest + Testing Library, y e2e con Playwright
- [Foto del hero](docs/HERO_PHOTO.md): licencias, preparación y crédito
- [SEO y compartir](docs/SEO.md): metadatos, imagen para compartir, favicon e iconos
- [Milestones](docs/MILESTONES.md): plan de trabajo y registro
