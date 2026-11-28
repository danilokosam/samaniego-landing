/**
 * Prepara la foto del hero:
 *   bun run hero:prepare ruta/a/la/foto.jpg
 *
 * 1. Corrige la orientación EXIF.
 * 2. Si mide menos de 2560 px de ancho, la amplía con Lanczos3 + reducción de ruido leve + enfoque
 *    (sharp/libvips). Para fotos muy pequeñas, un upscaler con IA (Real-ESRGAN) da mejor resultado:
 *    ver docs/HERO_PHOTO.md.
 * 3. La guarda como src/assets/images/hero.jpg (JPEG de alta calidad). Astro genera luego los
 *    tamaños y formatos modernos (AVIF/WebP) y la página aplica el filtro oscuro por CSS,
 *    así el archivo original no se oscurece.
 */
import { mkdir, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';
import { HERO_OUTPUT, planHeroResize } from '../src/lib/hero';

const input = process.argv[2];
if (!input) {
  console.error('Uso: bun run hero:prepare <ruta-a-la-foto>');
  process.exit(1);
}

const output = resolve(HERO_OUTPUT);
const image = sharp(input, { failOn: 'error' }).rotate();
const { width = 0, height = 0 } = await image.metadata();
if (!width || !height) {
  console.error('No se pudieron leer las dimensiones de la imagen.');
  process.exit(1);
}

const plan = planHeroResize({ width, height });
let pipeline = image;
if (plan.upscale) {
  pipeline = pipeline
    .resize({ width: plan.width, height: plan.height, kernel: 'lanczos3' })
    .median(3)
    .sharpen({ sigma: 1, m1: 0.6, m2: 2.5 });
}

await mkdir(dirname(output), { recursive: true });
await pipeline
  .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
  .withMetadata({ orientation: undefined })
  .toFile(output);

const { size } = await stat(output);
console.log(
  [
    `Original: ${width}×${height}px`,
    plan.upscale
      ? `Ampliada ×${plan.factor} → ${plan.width}×${plan.height}px (Lanczos3 + enfoque)`
      : 'Resolución suficiente: sin ampliar',
    `Guardada en ${HERO_OUTPUT} (${(size / 1024).toFixed(0)} KB)`,
    plan.warning ? `⚠️  ${plan.warning}` : '',
  ]
    .filter(Boolean)
    .join('\n'),
);
