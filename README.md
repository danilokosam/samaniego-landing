# samaniego-landing

Landing page inmersiva con estética _glassmorphism_ premium, construida con
[Astro](https://astro.build) 7, TypeScript (strict), Tailwind CSS v4 y GSAP.

![Vista previa](public/og-image.png)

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

| Comando                | Acción                                    |
| ---------------------- | ----------------------------------------- |
| `bun run dev`          | Servidor de desarrollo                    |
| `bun run build`        | `astro check` + build estático en `dist/` |
| `bun run preview`      | Sirve `dist/` localmente                  |
| `bun run check`        | Solo type-check                           |
| `bun run format`       | Formatea con Prettier (+ orden de clases) |
| `bun run format:check` | Verifica el formato                       |

## Configuración

Copia `.env.example` a `.env` (o define la variable en tu plataforma de despliegue):

```bash
SITE_URL=https://tu-dominio.com
PUBLIC_GOOGLE_MAPS_API_KEY=   # opcional
```

Con `SITE_URL` se activan la URL canónica, las URLs absolutas de Open Graph, `sitemap-index.xml`
y la línea `Sitemap:` de `robots.txt`. Sin ella el sitio funciona igual.

`PUBLIC_GOOGLE_MAPS_API_KEY` (opcional) activa la Maps Embed API oficial y las experiencias por reseñas
(Places API). Créala en Google Cloud, habilita _Maps Embed API_, _Maps JavaScript API_ y _Places API (New)_
y **restríngela por referrer HTTP** a tu dominio. Sin clave, el mapa y la navegación funcionan igual.

## Dónde cambiar cada cosa

| Quiero cambiar…                       | Archivo                                                       |
| ------------------------------------- | ------------------------------------------------------------- |
| Textos, experiencias, clima, acciones | `src/data/home.ts`                                            |
| Noticias                              | `src/data/news.ts`                                            |
| Ubicación y destinos del mapa         | `src/config/location.ts`                                      |
| Lugares de respaldo (sin API key)     | `src/data/places.ts`                                          |
| Nombre del sitio, SEO, navegación     | `src/config/site.ts`                                          |
| Colores, tipografía, radios, sombras  | `src/styles/tokens.css`                                       |
| Imagen hero                           | `SceneBackground` → prop `image` (en `src/pages/index.astro`) |
| Iconos disponibles                    | `src/lib/icons.ts`                                            |
| Animaciones                           | atributos `data-animate` / `src/lib/animations/presets.ts`    |

> El contenido actual es **de ejemplo** (placeholders realistas). La escena del hero es una
> ilustración SVG generada en build; sustitúyela por una imagen real pasando `image` a `SceneBackground`.

## Documentación

- [Arquitectura](docs/ARCHITECTURE.md): carpetas, capas, alias y cómo crecer
- [Sistema de diseño](docs/DESIGN_SYSTEM.md): referencia rápida de tokens y reglas visuales
- [Componentes](docs/COMPONENTS.md): catálogo y props
- [Animaciones](docs/ANIMATIONS.md): GSAP, `data-animate`, reduced motion
- [Milestones](docs/MILESTONES.md): plan de trabajo y registro
