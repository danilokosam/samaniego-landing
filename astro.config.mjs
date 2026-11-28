// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { resolveSiteUrl } from './src/lib/site-url.ts';

// URL pública: SITE_URL (en .env o en el despliegue) o la URL de producción de Netlify/Vercel/
// Cloudflare Pages. Activa canonical, Open Graph absoluto (tarjetas al compartir) y sitemap.
const env = { ...process.env, ...loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '') };
const site = resolveSiteUrl(env);
if (!site) {
  console.warn(
    '[seo] Sin SITE_URL: las tarjetas al compartir necesitan URLs absolutas. Define SITE_URL (ver docs/SEO.md).',
  );
}

// https://astro.build/config
export default defineConfig({
  site,
  integrations: site ? [sitemap()] : [],
  // Precarga las páginas internas al pasar el ratón o tocar un enlace: navegación casi instantánea.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss()],
  },
});
