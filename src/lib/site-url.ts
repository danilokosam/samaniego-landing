/**
 * URL pública del sitio (sin barra final). Orden: SITE_URL explícita → URL de producción de la
 * plataforma de despliegue (Netlify `URL`, Vercel `VERCEL_PROJECT_PRODUCTION_URL`, Cloudflare Pages
 * `CF_PAGES_URL`). Sin URL, canonical/OG absolutos y sitemap se desactivan.
 * Sin imports con alias: lo usa astro.config.mjs.
 */
export function resolveSiteUrl(
  env: Partial<Record<string, string | undefined>>,
): string | undefined {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL;
  const raw =
    env.SITE_URL || env.URL || (vercel ? `https://${vercel}` : undefined) || env.CF_PAGES_URL;
  return raw ? raw.replace(/\/+$/, '') : undefined;
}
