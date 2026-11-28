# Sistema de diseño — Premium 3D Travel Explorer · Glassmorphism

> Referencia rápida para implementar UI sin recorrer el proyecto.
> Fuente original: [`design-system.json`](./design-system.json) · Implementación: `src/styles/tokens.css` y `src/styles/utilities.css`.
> El JSON es **dirección visual**, no una especificación literal de contenido o layout.

## 1. Filosofía

**Palabras clave:** premium · inmersivo · cinematográfico · editorial · glassmorphism · profundidad.

1. La **imagen del destino es la protagonista**: los paneles la enmarcan, no la tapan.
2. Los paneles **flotan y son translúcidos**: nada de bloques sólidos de dashboard.
3. **Legibilidad** sobre imágenes complejas con gradientes, blur y contraste sutil.
4. Acentos **contenidos**: nada de neón excesivo.
5. **Profundidad** con capas, sombras, blur, escala y perspectiva.

## 2. Colores

> **Paleta v2 (rediseño):** inspirada en la web de referencia (crepúsculo azul, papel cálido y coral).
> El antiguo acento `gold` se renombró a `accent` (coral). Secciones claras: `paper` + `ink-dark`.
>
> | Token                         | Valor                 | Uso                          |
> | ----------------------------- | --------------------- | ---------------------------- |
> | `deep`                        | `#1a2230`             | Fondo oscuro (azul noche)    |
> | `slate`                       | `#2c3e57`             | Azul crepúsculo              |
> | `paper`                       | `#ecebe7`             | Secciones claras             |
> | `ink-dark` / `ink-dark-muted` | `#1b2230` / `#4b5566` | Texto sobre `paper`          |
> | `accent` / `accent-soft`      | `#e8836b` / `#f2a28f` | Coral: marca, eyebrows, pins |
> | `blue`                        | `#6d8fc0`             | Periwinkle: nav activa, foco |
>
> La tabla siguiente describe la versión inicial; los valores vigentes están en `src/styles/tokens.css`.

La paleta por defecto de Tailwind está **desactivada** (`--color-*: initial`): solo existen estos colores.

| Token (Tailwind)  | Valor                    | JSON                   | Uso                                             |
| ----------------- | ------------------------ | ---------------------- | ----------------------------------------------- |
| `deep`            | `#182332`                | `background_deep`      | Fondo principal                                 |
| `slate`           | `#293747`                | `background_slate`     | Fondo secundario / gradientes                   |
| `ink`             | `#F4F3F0`                | `text_primary`         | Texto principal                                 |
| `ink-soft`        | `#D0D6DE`                | `text_secondary`       | Texto secundario, nav inactiva                  |
| `ink-muted`       | `#A7B2C0`                | `text_muted`           | Metadata, descripciones pequeñas                |
| `gold`            | `#D6A75E`                | `accent_gold`          | Marca, pins, énfasis cálido. **Con moderación** |
| `blue`            | `#3D78D8`                | `accent_blue`          | Nav activa, acción primaria, foco, rutas        |
| `blue-deep`       | `#2459B4`                | `accent_blue_deep`     | Final del gradiente primario                    |
| `blue-light`      | `#6AA0EE`                | _(derivado)_           | Hover del botón primario                        |
| `glow`            | `rgb(104 170 255 / .30)` | `accent_glow`          | Halos sutiles                                   |
| `star`            | `#E8C06E`                | `star_rating`          | Estrellas de valoración                         |
| `glass`           | `rgb(35 48 64 / .48)`    | `surface_glass`        | Fondo glass estándar                            |
| `glass-strong`    | `rgb(30 43 58 / .66)`    | `surface_glass_strong` | Fondo glass para paneles con texto              |
| `glass-light`     | `rgb(255 255 255 / .07)` | `surface_glass_light`  | Fondo glass sutil / hovers                      |
| `line`            | `rgb(255 255 255 / .20)` | `border_glass`         | Bordes glass                                    |
| `line-subtle`     | `rgb(255 255 255 / .10)` | `border_glass_subtle`  | Bordes secundarios, separadores                 |
| `line-bright`     | `rgb(255 255 255 / .32)` | _(derivado)_           | Borde en hover/focus                            |
| `nav-active`      | `rgb(59 130 246 / .14)`  | nav `active_state`     | Fondo del ítem de nav activo                    |
| `nav-active-line` | `rgb(130 190 255 / .65)` | nav `active_state`     | Borde del ítem activo, contorno de foco         |

Ejemplos: `bg-deep`, `text-ink-muted`, `border-line-subtle`, `text-gold`, `fill-star`.

## 3. Tipografía

| Rol         | Fuente                    | Clase Tailwind                      |
| ----------- | ------------------------- | ----------------------------------- |
| Display     | Playfair Display Variable | `font-display`                      |
| UI / cuerpo | Inter Variable            | `font-sans` (por defecto en `html`) |

Fuentes auto-hospedadas con `@fontsource-variable` (importadas en `global.css`).

> **Por qué estas fuentes:** Playfair Display es una de las serif editoriales más usadas en Google Fonts y
> habitual en portales de noticias; tiene más cuerpo que Cormorant Garamond (la elección inicial), así que se
> lee mejor en pantalla y en móvil. Inter es la sans-serif de referencia para texto e interfaz en pantalla.
> Ambas figuran en las sugerencias del JSON original (`display_serif`, `ui_sans_serif`).

| Nivel (JSON)        | Clase          | Tamaño                   | Peso | Line-height | Tracking |
| ------------------- | -------------- | ------------------------ | ---- | ----------- | -------- |
| `destination_title` | `text-display` | `clamp(44px, 6vw, 76px)` | 400  | 1.0         | -0.03em  |
| `section_title`     | `text-section` | 20 → 24px (fluido)       | 500  | 1.25        | —        |
| `body`              | `text-body`    | 14 → 17px (fluido)       | 400  | 1.5         | —        |
| `metadata`          | `text-meta`    | 13px                     | 400  | 1.4         | —        |
| `eyebrow`           | `eyebrow`      | 12px, **uppercase**      | 500  | 1.2         | 0.12em   |

Los tamaños `text-*` ya incluyen line-height, tracking y peso. `eyebrow` es una utilidad propia que además aplica `uppercase`.

## 4. Espaciado

Escala del JSON: **4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 px** → Tailwind `1 · 2 · 3 · 4 · 6 · 8 · 12 · 16`.

| Uso              | Valor                    | Clase sugerida          |
| ---------------- | ------------------------ | ----------------------- |
| Padding exterior | `clamp(20px, 4vw, 48px)` | `p-gutter`, `px-gutter` |
| Padding de panel | 16–24px                  | `p-4 md:p-6`            |
| Entre secciones  | 24–32px                  | `gap-6 lg:gap-8`        |
| Compacto         | 8–12px                   | `gap-2`, `gap-3`        |

## 5. Glassmorphism

| Utilidad            | Fondo                         | Blur | Borde           | Cuándo                                                        |
| ------------------- | ----------------------------- | ---- | --------------- | ------------------------------------------------------------- |
| `glass`             | blanco 6 % + degradado de luz | 28px | blanco 28 %     | Cards (vidrio esmerilado)                                     |
| `glass-subtle`      | `glass-light`                 | 14px | `line-subtle`   | Elementos pequeños/secundarios                                |
| `glass-strong`      | `deep/42` + degradado de luz  | 28px | blanco 28 %     | Paneles con mucho texto, barra fija                           |
| `glass-interactive` | —                             | —    | → `line-bright` | Añadir a cualquier glass clicable: lift + glow en hover/focus |

Todas añaden `saturate(130%)` y `shadow-glass` (sombra difusa + brillo interior).
Sin soporte de `backdrop-filter` caen a un fondo opaco legible.

**Reglas**

- Solo el **fondo** es translúcido; nunca `opacity` en el panel completo.
- No convertir cada elemento en una tarjeta glass: mantener jerarquía y espacio negativo.
- Bordes finos que "capturan luz"; nada de bordes gruesos u opacos.
- Verificar el contraste del texto sobre glass.

### Vidrio esmerilado + degradado fluido (cards)

Las cards (`glass`, `glass-strong`) son **vidrio esmerilado**: blanco translúcido con degradado de luz,
`blur(28px) saturate(160%)`, borde blanco 28 %, brillo interior y sombra profunda. Para que el efecto se vea,
las secciones con cards llevan detrás `FluidBackdrop` (manchas azul/cian/violeta/dorado difuminadas que se
mueven despacio, bordes desvanecidos; estático con reduced motion). El padre necesita `relative isolate`.

### Botones

Planos, sin vidrio ni reflejos, con esquinas moderadas (`rounded-button`, 10px). Componente `Button`:

| Variante       | Aspecto                                                                | Uso                                                    |
| -------------- | ---------------------------------------------------------------------- | ------------------------------------------------------ |
| `primary`      | Sólido `bg-cta` (papel claro `#f4f2ed`), texto `cta-ink`, `shadow-cta` | Acción principal: Cómo llegar, Usar mi ubicación…      |
| `glass`        | Plano: `bg-white/6`, borde `white/20` (hover `white/12` y `white/40`)  | Secundaria: Ver todas las noticias, Conoce las fiestas |
| `ghost`        | Solo texto, hover `white/10`                                           | Terciaria                                              |
| `outline`      | Contorno `white/60` sobre fotos                                        | Hero y cabecera                                        |
| `outline-dark` | Contorno tinta sobre papel                                             | Secciones claras                                       |

Todos: `font-medium tracking-tight`, `transition-all duration-200 ease-out active:scale-[0.97]`. La barra
"Cómo llegar" del inicio (`ActionBar`) usa el mismo sólido `bg-cta`.

## 6. Forma y profundidad

| Token           | Valor | JSON                 | Clase            |
| --------------- | ----- | -------------------- | ---------------- |
| `radius-frame`  | 40px  | outer_frame 36–48    | `rounded-frame`  |
| `radius-panel`  | 26px  | large_panels 24–30   | `rounded-panel`  |
| `radius-card`   | 18px  | small_cards 14–20    | `rounded-card`   |
| `radius-button` | 10px  | botones (no píldora) | `rounded-button` |
| `radius-nav`    | 16px  | nav activa 14–18     | `rounded-nav`    |
| `radius-thumb`  | 14px  | thumbnails 12–16     | `rounded-thumb`  |

| Sombra               | Valor                                                            | Clase                |
| -------------------- | ---------------------------------------------------------------- | -------------------- |
| `shadow-glass`       | `0 18px 48px rgb(0 0 0/.22), inset 0 1px 0 rgb(255 255 255/.08)` | `shadow-glass`       |
| `shadow-glass-hover` | `0 24px 56px rgb(0 0 0/.30), inset 0 1px 0 rgb(255 255 255/.12)` | `shadow-glass-hover` |
| `shadow-cta`         | `0 6px 18px -8px rgb(0 0 0/.5)`                                  | `shadow-cta`         |
| `shadow-glow`        | `0 0 22px rgb(104 170 255/.22)`                                  | `shadow-glow`        |

**Capas de profundidad:** escena de fondo → paneles flotantes → controles inferiores. El parallax es opcional, sutil y se desactiva con reduced motion.

## 7. Componentes (receta visual)

| Componente                | Receta                                                                                                                                                                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Navegación**            | Horizontal, minimalista, con iconos. Inactivo `text-ink-soft`. Activo: `bg-nav-active border border-nav-active-line shadow-glow rounded-nav`. Etiquetas pequeñas junto o bajo el icono.                                       |
| **Lista de experiencias** | Panel `glass`. Cabecera: título + acción "Ver todo" secundaria. Ítem: thumbnail 72–96px `rounded-thumb` a la izquierda, título 14–16px medium y rating (estrella `star`, texto `ink-muted`) a la derecha. Separación 14–18px. |
| **Tarjeta de clima**      | `glass` compacto. Título pequeño + flecha. Temperatura grande en peso ligero. Icono fino con acento. Texto secundario `ink-muted`.                                                                                            |
| **Tarjeta de mapa**       | `glass` con imagen/preview del mapa recortada y redondeada, estilo oscuro con rutas/pins luminosos (`blue`/`gold`).                                                                                                           |
| **Action cards**          | Fila horizontal de tarjetas `glass glass-interactive` cerca del borde inferior. Icono fino, título medium, descripción opcional `text-meta text-ink-muted`.                                                                   |
| **Botones**               | Planos y con esquinas de 10px (`rounded-button`); ver §5 → Botones. Primario sólido papel claro con texto tinta; secundario con fondo sutil y borde fino.                                                                     |
| **Perfil**                | No aplica en este sitio (no es una red social): a la derecha solo va el botón de menú. `Avatar` queda disponible en `ui/` por si se necesita.                                                                                 |

## 8. Iconografía

- Librería: **Lucide** (outline), trazo **1.5–2px**, proporciones consistentes.
- Color: `ink-soft`/`ink`; acentos `blue`/`gold` para estados activos.
- Evitar: estilos mezclados, iconos rellenos o decorativos sobredimensionados.

## 9. Imágenes

- **Hero:** render 3D/isométrico cinematográfico del destino; luces ámbar sobre tonos azul crepúsculo; profundidad en primer plano, plano medio y fondo. Es la identidad de la página.
- Si no hay imagen hero: usar una imagen bien compuesta + **gradiente oscuro** (`scrim-bottom`, `scrim-left`), nunca un dashboard plano.
- **Thumbnails:** fotografía cálida/natural, ~1:1, `rounded-thumb`, `object-cover`.
- **Mapa:** superficie oscura, etiquetas discretas, rutas brillantes y pins luminosos.
- Overlays de oscurecimiento solo donde haya texto.

### Skeletons de carga

Lo que tarda en llegar (fotos, mapas, datos del clima) muestra un **skeleton** con brillo en vez de un hueco:

| Utilidad        | Uso                                                                                       |
| --------------- | ----------------------------------------------------------------------------------------- |
| `skeleton`      | Bloque con brillo (`--color-slate`; cámbialo con `[--skeleton-bg:…]`, p. ej. sobre papel) |
| `skeleton-text` | Valor de texto como barra redondeada (texto transparente)                                 |

- Fotos e iframes: contenedor con `data-skeleton class="skeleton"` y la imagen como **hijo directo**.
  `src/lib/dom/skeleton.ts` añade `data-loaded` al cargar (o fallar): el brillo se detiene y la foto entra con
  fundido (`--motion-slow`). Respaldo: se muestra a los 4 s aunque no haya JS. Ya lo usan `CardImage`,
  `FeaturedStory`, `Carousel`, la foto del artículo y `MapEmbed` (con aviso "Cargando mapa…").
- Datos en cliente: estado `data-state="loading" | "ready" | "error"` en la raíz y clases
  `group-data-[state=loading]/<grupo>:skeleton-text` en los valores (ver `WeatherCard`).
- La foto del hero **no** lleva skeleton ni fundido: es el LCP y debe pintarse cuanto antes.
- Con `prefers-reduced-motion` el brillo es estático.

## 10. Motion

| Aspecto           | Regla                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| Transiciones      | 180–320ms ease-out (`--motion-fast/base/slow`, `ease-out-soft`)                                   |
| Hover de tarjetas | Subir 2–4px (`--hover-lift: -3px`) y aumentar sombra; las fotos **no** hacen zoom                 |
| Nav activa        | Transición suave del resaltado                                                                    |
| Pins del mapa     | Glow o pulso sutil (opcional)                                                                     |
| Parallax          | Opcional y sutil                                                                                  |
| Entradas          | Solo al hacer scroll, `opacity` + `transform` (0.6s, 16px). Títulos y primera pantalla sin animar |
| Accesibilidad     | **Siempre** respetar `prefers-reduced-motion`                                                     |

Animaciones con GSAP: ver [`ANIMATIONS.md`](./ANIMATIONS.md).

## 11. Responsive

| Breakpoint          | Reglas                                                                                                                                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Desktop** (`lg+`) | Escena inmersiva dominante; paneles flotando alrededor; nav horizontal; acciones inferiores en fila.                                                                                            |
| **Tablet** (`md`)   | Paneles más estrechos y con menos padding; tarjetas secundarias pueden reubicarse; título y acción clave visibles.                                                                              |
| **Mobile** (`< md`) | Sin solapamientos que tapen el destino; paneles apilados o bottom sheet; nav compacta o con scroll horizontal; acción primaria a mano; la página sigue siendo usable aunque el hero se recorte. |

## 12. Accesibilidad

- Contraste legible sobre imágenes y glass.
- Foco visible: contorno `nav-active-line` + `shadow-glow` (global en `base.css`).
- Elementos semánticos (`<button>`, `<a>`), objetivos táctiles ≥ 44px en mobile.
- `alt` descriptivo en imágenes de contenido; `alt=""` en decorativas.
- `prefers-reduced-motion` respetado en CSS y GSAP.

## 13. Checklist para un componente nuevo

- [ ] Solo usa tokens (`bg-glass`, `rounded-card`, `text-ink-muted`…), sin valores hardcodeados.
- [ ] Glass solo donde aporta jerarquía.
- [ ] Contenido recibido por props / `src/data`, no hardcodeado.
- [ ] Estados hover/focus definidos, foco visible.
- [ ] Funciona en mobile sin solaparse.
- [ ] Animaciones con reduced motion.
