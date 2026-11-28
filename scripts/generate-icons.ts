/**
 * Genera los iconos del sitio a partir del emblema de Samaniego (estrella coral en un círculo,
 * el mismo de la cabecera):
 *   bun run icons
 *
 * Salida en public/: favicon.svg · favicon.ico (16/32/48) · apple-touch-icon.png (180) ·
 * icon-192.png · icon-512.png · icon-maskable-512.png · site.webmanifest
 */
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { site } from '../src/config/site';

const BG = '#1A2230';
const CORAL = '#E8836B';

/**
 * Emblema en un lienzo de 34×34. `scale` encoge el dibujo (zona segura de los iconos maskable)
 * y `rounded` redondea el fondo (favicon); los iconos de app usan fondo cuadrado (el sistema lo recorta).
 */
function emblem({ rounded = true, scale = 1 }: { rounded?: boolean; scale?: number } = {}): string {
  const t = (17 * (1 - scale)).toFixed(3);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34" fill="none">
  <rect width="34" height="34"${rounded ? ' rx="9"' : ''} fill="${BG}"/>
  <g transform="translate(${t} ${t}) scale(${scale})">
    <circle cx="17" cy="17" r="12.5" stroke="${CORAL}" stroke-opacity="0.55"/>
    <path d="M17 8.5 19.4 14.6 25.5 17 19.4 19.4 17 25.5 14.6 19.4 8.5 17 14.6 14.6 17 8.5Z" fill="${CORAL}"/>
  </g>
</svg>
`;
}

const png = (svg: string, size: number) =>
  sharp(Buffer.from(svg), { density: Math.ceil((72 * size) / 34) * 2 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/** Empaqueta PNGs en un .ico (formato con PNG embebido, admitido por todos los navegadores actuales). */
function toIco(images: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const entry = 6 + i * 16;
    header[entry] = size >= 256 ? 0 : size;
    header[entry + 1] = size >= 256 ? 0 : size;
    header.writeUInt16LE(1, entry + 4); // planos
    header.writeUInt16LE(32, entry + 6); // bits por píxel
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.data)]);
}

const favicon = emblem();
const square = emblem({ rounded: false, scale: 0.86 });
const maskable = emblem({ rounded: false, scale: 0.62 });

await writeFile('public/favicon.svg', favicon);
await writeFile(
  'public/favicon.ico',
  toIco(
    await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(favicon, size) }))),
  ),
);
await writeFile('public/apple-touch-icon.png', await png(square, 180));
await writeFile('public/icon-192.png', await png(square, 192));
await writeFile('public/icon-512.png', await png(square, 512));
await writeFile('public/icon-maskable-512.png', await png(maskable, 512));

const manifest = {
  name: site.title,
  short_name: site.name,
  description: site.description,
  lang: site.lang,
  start_url: '/',
  scope: '/',
  display: 'minimal-ui',
  background_color: BG.toLowerCase(),
  theme_color: site.themeColor,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};
await writeFile('public/site.webmanifest', `${JSON.stringify(manifest, null, 2)}\n`);
console.log('Iconos generados en public/.');
