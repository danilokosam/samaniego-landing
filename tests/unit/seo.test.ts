import { describe, expect, it } from 'vitest';
import { destinationJsonLd, resolveSiteUrl, websiteJsonLd } from '@lib/seo';

describe('resolveSiteUrl', () => {
  it('prioriza SITE_URL', () => {
    expect(resolveSiteUrl({ SITE_URL: 'https://samaniego.co', URL: 'https://x.netlify.app' })).toBe(
      'https://samaniego.co',
    );
  });

  it('detecta la URL de producción de Netlify, Vercel y Cloudflare Pages', () => {
    expect(resolveSiteUrl({ URL: 'https://samaniego.netlify.app' })).toBe(
      'https://samaniego.netlify.app',
    );
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: 'samaniego.vercel.app' })).toBe(
      'https://samaniego.vercel.app',
    );
    expect(resolveSiteUrl({ CF_PAGES_URL: 'https://samaniego.pages.dev' })).toBe(
      'https://samaniego.pages.dev',
    );
  });

  it('sin nada configurado devuelve undefined (y quita la barra final)', () => {
    expect(resolveSiteUrl({})).toBeUndefined();
    expect(resolveSiteUrl({ SITE_URL: 'https://samaniego.co/' })).toBe('https://samaniego.co');
  });
});

describe('Datos estructurados (JSON-LD)', () => {
  it('WebSite con nombre, idioma y URL', () => {
    const data = websiteJsonLd({ url: 'https://samaniego.co/' });
    expect(data).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Samaniego',
      inLanguage: 'es',
      url: 'https://samaniego.co/',
    });
  });

  it('el destino (Samaniego, Nariño) con coordenadas reales', () => {
    const data = destinationJsonLd({
      url: 'https://samaniego.co/',
      image: 'https://samaniego.co/og-image.jpg',
    });
    expect(data['@type']).toBe('TouristDestination');
    expect(data.geo).toMatchObject({
      '@type': 'GeoCoordinates',
      latitude: 1.33895,
      longitude: -77.59338,
    });
    expect(data.address).toMatchObject({ addressRegion: 'Nariño', addressCountry: 'CO' });
    expect(data.image).toBe('https://samaniego.co/og-image.jpg');
  });
});
