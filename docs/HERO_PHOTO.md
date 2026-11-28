# Foto del hero

> **Estado actual:** el hero del inicio es una foto a pantalla completa (estilo editorial) con tinte azul
> crepúsculo. La foto actual es **provisional** (El Tiempo, derechos de su autor), publicada por decisión
> del propietario del proyecto con crédito en el pie de página (`heroCredit` en `src/config/hero.ts`).
> Sustitúyela por una foto propia o con permiso con `bun run hero:prepare <foto>` y actualiza el crédito.
> Después regenera la imagen para compartir con `bun run og:image` (ver `docs/SEO.md`).
> Sin foto, se muestra la ilustración estática.

La página usa automáticamente cualquier foto en `src/assets/images/hero.(avif|webp|jpg|jpeg|png)`.
Sin foto, se muestra la ilustración original animada `SamaniegoScene` (opción por defecto, sin problemas de derechos). El filtro oscuro se aplica **por CSS**
(`brightness 55% · saturate 85%` + velo azul `bg-deep/35`), así el archivo original no se modifica
y la intensidad se ajusta en `src/components/layout/SceneBackground.astro`.

> **Sobre "animar" o redibujar fotos ajenas:** convertir una foto con copyright en dibujo o animación es una
> obra derivada y sigue necesitando permiso del autor. Por eso la escena por defecto es una ilustración
> original (no calcada de fotografías).

## 1. Conseguir una foto que se pueda usar

Es un sitio con fines comerciales, así que la foto debe tener permiso de uso comercial:

| Fuente                                               | ¿Sirve?                                            |
| ---------------------------------------------------- | -------------------------------------------------- |
| Foto propia                                          | ✅                                                 |
| Alcaldía / fotógrafo local **con permiso escrito**   | ✅ (añade el crédito)                              |
| Licencia **CC0** o **CC BY / CC BY-SA**              | ✅ (CC BY exige crédito; CC BY-SA, misma licencia) |
| Licencias **NC** (no comercial)                      | ❌                                                 |
| Fotos de Google, redes sociales o medios sin permiso | ❌                                                 |

> En noviembre de 2026 no había fotos de paisaje de Samaniego (Nariño) con licencia libre en Wikimedia
> Commons ni en Openverse. Subir tus propias fotos a Commons (CC BY-SA) también ayuda al municipio.

Recomendado: horizontal, mínimo **2560 px de ancho**, panorámica del pueblo al atardecer o anochecer
(luces cálidas sobre azul), con una zona despejada a la izquierda para el título.

## 2. Prepararla

```bash
bun run hero:prepare ruta/a/la/foto.jpg
```

El script (`scripts/prepare-hero.ts`, con `sharp`/libvips):

1. Corrige la orientación EXIF.
2. Si mide menos de 2560 px, la amplía con **Lanczos3**, reducción de ruido leve y enfoque.
   Avisa si hay que ampliar más de 3× (la calidad baja).
3. La guarda como `src/assets/images/hero.jpg`. En el build, Astro genera tamaños y WebP/AVIF.

### Fotos muy pequeñas: upscale con IA (opcional)

Para ampliar 3× o más, un modelo de super-resolución da mejores resultados que Lanczos:

1. Descarga [Real-ESRGAN ncnn Vulkan](https://github.com/xinntao/Real-ESRGAN/releases) (Windows, sin instalación).
2. `realesrgan-ncnn-vulkan.exe -i foto.jpg -o foto-x4.png -n realesrgan-x4plus`
3. `bun run hero:prepare foto-x4.png`

## 3. Crédito y texto alternativo

En `src/config/hero.ts`:

```ts
export const heroAlt = 'Vista del casco urbano de Samaniego al atardecer';
export const heroCredit = { author: 'Nombre', license: 'CC BY 4.0', url: 'https://…' };
```

El crédito aparece en el pie de página (`PhotoCredit`).

## Galería de fiestas (carrusel)

Las fotos del carrusel (`src/data/gallery.ts`) son de Wikimedia Commons con licencias que permiten uso
comercial **con atribución**: CC0, CC BY 2.0 y CC BY-SA 4.0. El crédito (autor, licencia y enlace a la fuente)
se muestra bajo cada imagen. Al estar redimensionadas, las CC BY-SA mantienen esa licencia.

- No hay fotos libres de las fiestas **en Samaniego**: las del carnaval son de Pasto y las de bandas de
  Sincelejo, y se rotulan como tales ("imagen ilustrativa").
- Para añadir una foto: guárdala en `src/assets/images/fiestas/`, impórtala en `gallery.ts` y rellena
  `author`, `license`, `licenseUrl` y `sourceUrl`. Los tests exigen licencia CC y fuente.
- **Dar crédito no autoriza a usar fotos con copyright**: sin licencia libre o permiso escrito del autor,
  no se pueden publicar aunque se le cite.
