# Guía para desarrolladores

De dónde sale cada dato de la página, cómo funcionan los mapas y las reseñas, y qué opciones hay para
publicar noticias del pueblo en tiempo real.

> Resumen rápido: **el clima y los mapas son reales y gratuitos**; **las noticias y las reseñas son de ejemplo**
> hasta conectar una fuente real. Nada ficticio se presenta como real: las reseñas muestran la nota
> "Valoraciones de ejemplo".

---

## 1. Fuentes de datos actuales (por card / sección)

| Sección / card                             | Fuente actual                                                                                                             | ¿Real?                           | Cuándo se obtiene  | Archivo                                                         |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------ | --------------------------------------------------------------- |
| Hero (título, texto, botones)              | Texto fijo                                                                                                                | Sí (copy)                        | Build              | `src/data/home.ts`                                              |
| Fondo del hero                             | Ilustración original `SamaniegoScene` (o foto en `src/assets/images/hero.*`)                                              | —                                | Build              | `src/components/art/SamaniegoScene.astro`, `src/config/hero.ts` |
| **Clima ahora**                            | [Open-Meteo](https://open-meteo.com/) (gratis, sin key, CC BY 4.0)                                                        | ✅ Sí                            | En vivo, navegador | `src/lib/weather/`                                              |
| **Mapa de Samaniego** (card)               | Google Maps (iframe embebido, sin key)                                                                                    | ✅ Sí                            | En vivo, navegador | `src/components/blocks/MapEmbed.astro`, `src/lib/maps/urls.ts`  |
| **Experiencias destacadas**                | Lugares reales (OpenStreetMap) + **valoraciones y reseñas de ejemplo**                                                    | ⚠️ Reseñas no                    | Build              | `src/data/places.ts`                                            |
| Acciones rápidas                           | Enlaces fijos; "Restaurantes" abre una búsqueda en Google Maps                                                            | Sí                               | —                  | `src/data/home.ts`                                              |
| **Últimas noticias / Noticias / Artículo** | Array de 20 noticias de ejemplo                                                                                           | ⚠️ No                            | Build              | `src/data/news.ts`                                              |
| **Fiestas** (inicio y `/fiestas`)          | Información contrastada con fuentes (Radio Nacional, Diario del Sur, Cancillería, Wikipedia)                              | ✅ Sí                            | Build              | `src/data/festivities.ts`                                       |
| **Fotos de noticias**                      | 20 fotos ilustrativas (Openverse; CC BY / CC BY-SA / CC0 / dominio público), una por tema, con crédito en card y artículo | ✅ Fotos reales, no de Samaniego | Build              | `src/data/news-images.ts`, `src/assets/images/noticias/`        |
| **Fotos de fiestas**                       | Portada de cada fiesta tomada de la galería                                                                               | ✅                               | Build              | `src/lib/festivities.ts`                                        |
| **Galería de fiestas** (carrusel)          | 7 fotos de Wikimedia Commons con licencia libre (CC0 / CC BY / CC BY-SA), de Pasto y Sincelejo (ilustrativas)             | ✅ Fotos reales, no de Samaniego | Build              | `src/data/gallery.ts`, `src/assets/images/fiestas/`             |
| /mapa — destinos                           | Coordenadas de OpenStreetMap                                                                                              | ✅ Sí                            | Build              | `src/config/location.ts`                                        |
| /mapa — ruta y navegación                  | Geolocalización del navegador + Google Maps                                                                               | ✅ Sí                            | En vivo, navegador | `src/lib/geolocation.ts`, `src/lib/maps/directions.ts`          |

### Flujo

```
Build (bun run build)                      Navegador del visitante
─────────────────────                      ───────────────────────
src/data/news.ts   ─┐                      Open-Meteo API  ──► Clima ahora
src/data/places.ts ─┼─► HTML estático ──►  Google Maps iframe ──► Mapa / ruta
src/data/home.ts   ─┘                      navigator.geolocation ──► origen de la ruta
src/config/*                               (opcional, con key) Google Places ──► Experiencias
```

El sitio es **estático** (Astro genera HTML en `dist/`). Lo que debe estar al día (clima, mapa, reseñas reales)
se pide desde el navegador, así no hace falta servidor.

### Contrato de datos

Los componentes dependen de **tipos**, no de la fuente (`src/types/index.ts`): `NewsItem`, `PlaceSummary`,
`Destination`… Cambiar de un array a un CMS o una base de datos solo exige producir objetos con la misma
forma; las páginas, cards y tests siguen igual.

---

## 2. Mapas

### Cómo funciona hoy (sin API key)

| Pieza                                   | Implementación                                                                                                                                                                                                                      |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mapa incrustado                         | `https://maps.google.com/maps?q=LAT,LNG&z=15&output=embed` (embed público, sin key)                                                                                                                                                 |
| Ruta en el mapa                         | Mismo embed con `saddr` (origen) y `daddr` (destino); `dirflg=d` carro, `w` a pie                                                                                                                                                   |
| "Iniciar navegación"                    | [Maps URLs](https://developers.google.com/maps/documentation/urls/get-started) oficiales: `https://www.google.com/maps/dir/?api=1&origin=…&destination=…&travelmode=…&dir_action=navigate` — en el móvil abre la app de Google Maps |
| "Abrir en Google Maps" / "Restaurantes" | `https://www.google.com/maps/search/?api=1&query=…`                                                                                                                                                                                 |
| Ubicación del usuario                   | `navigator.geolocation.getCurrentPosition` (pide permiso; HTTPS obligatorio en producción)                                                                                                                                          |
| Estilo oscuro                           | Filtro CSS `map-dark` sobre el iframe (el embed no admite estilos)                                                                                                                                                                  |

Flujo en `/mapa`: el usuario elige destino y modo → pulsa **Usar mi ubicación** → el navegador pide permiso →
se traza la ruta en el iframe y aparece **Iniciar navegación en Google Maps**. Si deniega el permiso o no hay
GPS, se explica qué hacer. **La ubicación no se guarda ni se envía a ningún servidor propio**: solo viaja en
la URL de Google Maps.

### Con API key (recomendado para producción)

Si existe `PUBLIC_GOOGLE_MAPS_API_KEY`, los iframes usan la **Maps Embed API** oficial
(`/maps/embed/v1/place` y `/directions`). La Embed API es **gratuita y sin límite de cargas**, y es la vía
soportada por Google; el embed público sin key funciona pero no está documentado y podría cambiar.

1. Google Cloud → crear proyecto y clave.
2. Habilitar **Maps Embed API** (y Maps JavaScript API + Places API (New) si se activan reseñas reales).
3. **Restringir la clave por referrer HTTP** (`https://tu-dominio.com/*`) — la clave es pública en el HTML.
4. Poner la clave en `.env` o en la plataforma de despliegue y volver a hacer build.

### Editar destinos

`src/config/location.ts` → array `destinations` (`id`, `name`, `lat`, `lng`). Coordenadas fáciles de obtener
en OpenStreetMap o con clic derecho en Google Maps. El test `tests/unit/maps.test.ts` comprueba que estén
dentro del municipio.

---

## 3. Reseñas ("Experiencias destacadas")

### Situación actual

- Lugares **reales** del casco urbano (OpenStreetMap): parroquia, parques, biblioteca, estadio.
- **Valoraciones y reseñas de ejemplo** (`sample: true` en `src/data/places.ts`), marcadas en pantalla con
  "Valoraciones de ejemplo.".
- Se ordenan con un **ranking bayesiano** (`src/lib/places/ranking.ts`): `(v/(v+m))·R + (m/(v+m))·C`
  con `m = 20` y `C = 4.0`, para que un 5.0 con 3 reseñas no supere a un 4.7 con 300. Se muestran las 3 mejores.

> ⚠️ Antes de publicar el sitio: o se activa una fuente real, o se quitan las valoraciones de ejemplo
> (dejar `rating`/`reviews`/`review` sin definir) para no mostrar opiniones inventadas a visitantes reales.

### Activar reseñas reales de Google (ya implementado, dormido)

Con `PUBLIC_GOOGLE_MAPS_API_KEY` el navegador carga la Maps JavaScript API y hace **una** búsqueda
`Place.searchByText` ("lugares de interés en Samaniego, Nariño", radio 6 km). Se rankean los resultados,
se elige la mejor reseña positiva y se sustituye la lista; aparece la atribución "Google Maps" y se oculta la
nota de ejemplo. Si falla, se queda la lista de respaldo.

Condiciones de Google Maps Platform a tener en cuenta:

- **No se pueden guardar** valoraciones ni reseñas (por eso se consultan en vivo, no en el build).
- Hay que mostrar la **atribución** de Google y el **autor** de cada reseña (ya implementado).
- **Coste**: cada visita al inicio hace una búsqueda de Places con campos de reseñas (SKU de pago tras la
  cuota gratuita mensual). Revisa la [tabla de precios](https://mapsplatform.google.com/pricing/) y pon
  **límites de cuota** en Google Cloud.
- La cobertura de reseñas en un municipio pequeño puede ser baja: el ranking descarta lugares con < 5 reseñas.

### Alternativas a Google

| Opción                     | Valoraciones        | Coste / acceso        | Comentario                                                                      |
| -------------------------- | ------------------- | --------------------- | ------------------------------------------------------------------------------- |
| OpenStreetMap / Overpass   | ❌                  | Gratis                | Solo datos del lugar (ya lo usamos para nombres y coordenadas)                  |
| Foursquare Places API      | ✅ (campos premium) | Cuota gratuita + pago | Cobertura probablemente escasa en Samaniego                                     |
| Tripadvisor Content API    | ✅                  | Requiere aprobación   | Orientado a turismo; pocos lugares del pueblo                                   |
| Selección editorial propia | — (sin nota)        | Gratis                | "Lugares recomendados por el portal", sin estrellas: honesto y sin dependencias |

---

## 4. Noticias en tiempo real: opciones

Hoy las noticias viven en `src/data/news.ts`. Cualquier opción debe producir objetos `NewsItem`
(`slug`, `title`, `description`, `body[]`, `category`, `date`).

### Opción A — CMS basado en Git (recomendada para empezar) · gratis

**Sveltia CMS** o **Decap CMS**: panel web (`/admin`) donde los editores escriben noticias; cada noticia se
guarda como archivo Markdown en el repositorio y el despliegue (Netlify, Vercel, Cloudflare Pages) se rehace
solo en ~1–2 minutos.

- ✅ Gratis, sin base de datos, historial y respaldo en Git, encaja con Astro **Content Collections**.
- ✅ Fotos subidas por el editor (con sus derechos).
- ⚠️ "Casi" tiempo real (lo que tarde el build). Pensado para pocos editores.

### Opción B — CMS headless con webhook

**Strapi** o **Directus** (autohospedados, gratis) o **Sanity / Contentful** (planes gratuitos con límites).
Al publicar, un webhook dispara el build. Mejor experiencia editorial, roles, programación de publicaciones.
Astro puede leerlos en build con un _content loader_.

### Opción C — Base de datos + renderizado en servidor (tiempo real de verdad)

**Supabase** (Postgres, plan gratuito, con _Realtime_), Turso o Astro DB + un adapter de Astro
(Vercel/Netlify/Node) para que `/noticias` se genere en cada visita (o con caché corta).

- ✅ La noticia aparece al instante; Supabase Realtime puede incluso empujar titulares nuevos sin recargar.
- ⚠️ Requiere hosting con servidor/funciones, panel de administración y más mantenimiento.

### Opción D — Agregar fuentes externas (complemento)

- **RSS** de medios regionales o de la Alcaldía (si lo publican), o búsquedas de Google News por
  "Samaniego Nariño".
- ⚠️ **Derechos de autor**: solo titular, resumen corto y enlace al medio original; no copiar textos ni fotos.
- ⚠️ Las redes sociales (p. ej. la página de Facebook de la Alcaldía) exigen API con tokens y revisión; no
  es práctico.

### Opción E — Envíos de la comunidad con moderación (sin red social)

Formulario "Envía una noticia" (Netlify Forms / Formspree, gratis) → el equipo revisa → se publica por la
opción A/B/C. Sin comentarios ni reacciones. Si se recogen datos personales, cumplir la **Ley 1581 de 2012**
(habeas data) con aviso de privacidad.

### Recomendación

1. **Fase 1:** Sveltia/Decap CMS + Content Collections (gratis, rápido de montar).
2. **Fase 2:** si hacen falta varios editores, publicación instantánea o titulares en vivo → Supabase + SSR.
3. Complementar con RSS (titular + enlace) y un formulario moderado.

Migrar desde el array es directo: `src/lib/news.ts` (`getSortedNews`, `getNewsBySlug`…) pasa a leer la nueva
fuente y las páginas/tests no cambian.

---

## 5. Variables de entorno

| Variable                     | Obligatoria | Uso                                                               |
| ---------------------------- | ----------- | ----------------------------------------------------------------- |
| `SITE_URL`                   | Recomendada | Canonical, URLs absolutas de Open Graph, sitemap y `robots.txt`   |
| `PUBLIC_GOOGLE_MAPS_API_KEY` | No          | Embed API oficial + reseñas reales de Google Places (ver §2 y §3) |

Ver `.env.example`.

## 6. Antes de publicar

- [ ] Sustituir las noticias de ejemplo (o conectar un CMS).
- [ ] Activar reseñas reales o quitar las valoraciones de ejemplo de `src/data/places.ts`.
- [ ] Definir `SITE_URL`; si se usa la key de Google, restringirla por dominio y poner cuotas.
- [ ] Revisar textos legales: atribuciones (Open-Meteo, Google, OpenStreetMap) y aviso de privacidad si hay formularios.
- [ ] `bun run build` en verde (check + 200+ tests + build).

---

## 7. Opciones para producción (decisiones pendientes)

Resumen de todas las alternativas evaluadas, para decidir cuando la app salga a producción.
Estado actual = lo que hay hoy en el código. ⭐ = recomendación inicial.

### 7.1 Noticias

| Opción                                      | Tiempo real         | Coste                                 | Esfuerzo | Notas                                                                   |
| ------------------------------------------- | ------------------- | ------------------------------------- | -------- | ----------------------------------------------------------------------- |
| **Estado actual:** array `src/data/news.ts` | No (requiere build) | Gratis                                | —        | 20 noticias de ejemplo                                                  |
| ⭐ A. Sveltia CMS / Decap CMS (Git)         | Casi (1–2 min)      | Gratis                                | Bajo     | Panel `/admin`, Markdown en el repo, Content Collections                |
| B. Strapi / Directus / Sanity / Contentful  | Casi (webhook)      | Gratis–pago según plan                | Medio    | Roles, programación de publicaciones, mejor editor                      |
| C. Supabase / Turso / Astro DB + SSR        | Sí, instantáneo     | Plan gratuito + hosting con funciones | Alto     | Realtime para titulares en vivo; requiere adapter de Astro              |
| D. RSS de medios / Alcaldía (complemento)   | Según la fuente     | Gratis                                | Bajo     | Solo titular + resumen + enlace (derechos de autor)                     |
| E. Formulario ciudadano moderado            | Tras revisión       | Gratis (Netlify Forms / Formspree)    | Bajo     | Sin comentarios ni reacciones; Ley 1581 de 2012 si hay datos personales |

Ruta sugerida: **A** ahora → **C** si se necesitan varios editores o publicación instantánea; **D** y **E** como complementos.

### 7.2 Reseñas / Experiencias destacadas

| Opción                                      | Valoraciones reales | Coste                                              | Notas                                                                       |
| ------------------------------------------- | ------------------- | -------------------------------------------------- | --------------------------------------------------------------------------- |
| **Estado actual:** reseñas de ejemplo       | No (marcadas)       | Gratis                                             | No publicar así en producción                                               |
| ⭐ Google Places (ya implementado, dormido) | Sí                  | De pago tras cuota gratuita, 1 consulta por visita | Activar con `PUBLIC_GOOGLE_MAPS_API_KEY`; sin caché; atribución obligatoria |
| Selección editorial sin estrellas           | — (no aplica)       | Gratis                                             | Quitar `rating`/`reviews`/`review` de `src/data/places.ts`                  |
| Foursquare Places API                       | Sí (premium)        | Cuota gratuita + pago                              | Cobertura probablemente baja en Samaniego                                   |
| Tripadvisor Content API                     | Sí                  | Requiere aprobación                                | Orientado a turismo                                                         |

### 7.3 Mapas y navegación

| Opción                                        | Coste                                  | Notas                                                                                            |
| --------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Estado actual:** embed público sin key      | Gratis                                 | Funciona, pero no está documentado por Google y podría cambiar                                   |
| ⭐ Maps Embed API con key                     | Gratis (cargas ilimitadas)             | Vía oficial; restringir la key por dominio                                                       |
| Maps JavaScript API (mapa interactivo propio) | De pago tras cuota                     | Marcadores propios, estilos oscuros nativos, rutas personalizadas                                |
| MapLibre + OpenStreetMap (sin Google)         | Gratis (tiles de terceros con límites) | Estilo totalmente propio; la navegación se seguiría abriendo en Google Maps / Waze con un enlace |

La navegación paso a paso siempre se delega a la app (Google Maps; también se podría añadir un enlace a Waze).

### 7.4 Imagen del hero

| Opción                                                   | Derechos         | Notas                                        |
| -------------------------------------------------------- | ---------------- | -------------------------------------------- |
| **Estado actual:** ilustración original `SamaniegoScene` | Propios          | Animada, sin dependencias                    |
| Foto propia o con permiso escrito                        | ✅               | `bun run hero:prepare foto.jpg`              |
| Foto CC0 / CC BY / CC BY-SA                              | ✅ con crédito   | Ninguna disponible hoy de Samaniego (Nariño) |
| Redibujar/animar fotos de terceros                       | ❌ obra derivada | Necesita permiso igualmente                  |

### 7.5 Clima

| Opción                           | Coste                 | Notas                                                                                     |
| -------------------------------- | --------------------- | ----------------------------------------------------------------------------------------- |
| ⭐ **Estado actual:** Open-Meteo | Gratis                | Sin key; uso no comercial gratuito — para uso comercial intenso revisar su plan comercial |
| OpenWeatherMap / WeatherAPI      | Cuota gratuita + pago | Requieren key                                                                             |
| IDEAM (Colombia)                 | Gratis                | Datos oficiales; integración menos directa                                                |

### 7.6 Hosting y despliegue

| Opción                        | Coste         | Encaja con                                          |
| ----------------------------- | ------------- | --------------------------------------------------- |
| ⭐ Netlify / Cloudflare Pages | Plan gratuito | Sitio estático + CMS Git (opción A) + Netlify Forms |
| Vercel                        | Plan gratuito | Estático o SSR (opción C)                           |
| VPS propio + Node             | Pago          | Strapi/Directus autohospedado + SSR                 |

Build: `bun run build` · salida: `dist/` · variables: `SITE_URL`, `PUBLIC_GOOGLE_MAPS_API_KEY` (opcional).
