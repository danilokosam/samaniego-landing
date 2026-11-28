# SEO, favicon y tarjetas para compartir

Todo lo necesario para que el sitio se indexe bien y que, al compartir un enlace (WhatsApp, Facebook, X,
LinkedIn, Telegram…), aparezca una tarjeta con imagen, título y descripción.

![Vista previa al compartir el inicio](images/compartir-inicio.jpg)

## 1. URL pública (imprescindible para las tarjetas)

Las redes solo leen imágenes con **URL absoluta**. `astro.config.mjs` obtiene la URL pública con
`resolveSiteUrl()` (`src/lib/site-url.ts`), en este orden:

1. `SITE_URL` (en `.env` o en el panel del hosting): **recomendado**, sobre todo con dominio propio.
2. Netlify: `URL` · Vercel: `VERCEL_PROJECT_PRODUCTION_URL` · Cloudflare Pages: `CF_PAGES_URL` (automáticas).

Sin URL, el build avisa con `[seo] Sin SITE_URL…` y las tarjetas no mostrarán imagen. Con URL se activan
`canonical`, `og:url`, `og:image` absoluta, `sitemap-index.xml` y la línea `Sitemap:` de `robots.txt`.

## 2. Metadatos (`src/components/layout/Seo.astro`)

| Etiqueta                                    | Valor                                                                    |
| ------------------------------------------- | ------------------------------------------------------------------------ |
| `<title>` / `description`                   | Por página (props de `BaseLayout`/`PageLayout`); por defecto `site.ts`   |
| `robots`                                    | `index, follow, max-image-preview:large` · `noindex` en el 404           |
| `canonical`, `og:url`                       | URL absoluta de la página                                                |
| `og:type`                                   | `website`; `article` en las noticias (+ `article:published_time`)        |
| `og:image` (+ `secure_url`, `type`, tamaño) | `/og-image.jpg` 1200×630; en cada noticia, **su foto** a 1,91:1          |
| `og:image:alt`, `twitter:image:alt`         | Texto alternativo de la imagen                                           |
| `twitter:card`                              | `summary_large_image` (tarjeta grande)                                   |
| `og:locale`, `og:site_name`                 | `es_CO`, `Samaniego`                                                     |
| JSON-LD (inicio)                            | `WebSite` + `TouristDestination` (Samaniego, Nariño, coordenadas de OSM) |

Props disponibles (`SeoProps` en `src/types`): `title`, `description`, `image`, `imageAlt`, `imageWidth`,
`imageHeight`, `type`, `publishedTime`, `noindex`, `jsonLd`.

> **Noticias de ejemplo:** mientras `news.ts` tenga `sample: true`, la descripción (y por tanto la tarjeta al
> compartir) empieza por "Noticia de ejemplo." y **no** se publica JSON-LD `NewsArticle`, para no presentar
> contenido ficticio como real. Con noticias reales, quita `sample` y añade `NewsArticle` en
> `src/lib/seo.ts`.

## 3. Imagen para compartir (`public/og-image.jpg`)

1200×630, < 300 KB, composición **centrada** (las vistas pequeñas, como WhatsApp, recortan un cuadrado
central). Se genera con la foto del hero, el emblema y las fuentes del sitio:

```bash
bun run og:image   # Playwright (Chrome del sistema) + sharp → public/og-image.jpg
```

Vuelve a ejecutarlo si cambias la foto del hero (`bun run hero:prepare`) o el lema. La foto actual es
provisional (ver `docs/HERO_PHOTO.md`).

## 4. Favicon e iconos (`public/`)

Emblema de Samaniego (estrella coral en un círculo, el de la cabecera):

| Archivo                       | Uso                                              |
| ----------------------------- | ------------------------------------------------ |
| `favicon.svg`                 | Navegadores modernos (nítido a cualquier tamaño) |
| `favicon.ico` (16/32/48)      | Navegadores antiguos, lectores de RSS, Windows   |
| `apple-touch-icon.png`        | iPhone/iPad (180 px, fondo cuadrado)             |
| `icon-192.png`/`icon-512.png` | Android / PWA                                    |
| `icon-maskable-512.png`       | Android con máscara (zona segura al 62 %)        |
| `site.webmanifest`            | Nombre, colores e iconos                         |

```bash
bun run icons   # regenera todos desde el emblema (scripts/generate-icons.ts)
```

## 5. Comprobar antes de publicar

- Tests: `tests/dom/seo.test.ts`, `tests/unit/seo.test.ts`, `tests/unit/brand-assets.test.ts`,
  `tests/dom/sample-news.test.ts`.
- Build con URL: `SITE_URL=https://tu-dominio bunx --bun astro build` y revisa las `<meta>` de `dist/`.
- Ya publicado: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/),
  [opengraph.xyz](https://www.opengraph.xyz/), [Rich Results Test](https://search.google.com/test/rich-results)
  de Google. WhatsApp y Facebook guardan en caché la tarjeta: tras cambiarla, pulsa "Volver a extraer" en el
  depurador de Facebook (WhatsApp usa la misma caché).
- En Google Search Console, envía `https://tu-dominio/sitemap-index.xml`.

| Inicio (PC)                 | Inicio (móvil)                    | Noticia compartida                       |
| --------------------------- | --------------------------------- | ---------------------------------------- |
| ![PC](images/inicio-pc.jpg) | ![Móvil](images/inicio-movil.jpg) | ![Noticia](images/compartir-noticia.jpg) |
