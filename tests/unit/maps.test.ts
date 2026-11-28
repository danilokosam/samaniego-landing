import { describe, expect, it } from 'vitest';
import { SAMANIEGO, destinations } from '@config/location';
import {
  directionsEmbedUrl,
  navigationUrl,
  placeEmbedUrl,
  placeUrl,
  searchUrl,
} from '@lib/maps/urls';

const origin = { lat: 1.2136, lng: -77.2811 };
const params = (url: string) => new URL(url).searchParams;

describe('ubicación de Samaniego', () => {
  it('apunta al casco urbano (OpenStreetMap)', () => {
    expect(SAMANIEGO.lat).toBeCloseTo(1.339, 2);
    expect(SAMANIEGO.lng).toBeCloseTo(-77.593, 2);
  });

  it('los destinos tienen id único, nombre y coordenadas dentro del municipio', () => {
    const ids = destinations.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const d of destinations) {
      expect(d.name.length).toBeGreaterThan(3);
      expect(Math.abs(d.lat - SAMANIEGO.lat)).toBeLessThan(0.05);
      expect(Math.abs(d.lng - SAMANIEGO.lng)).toBeLessThan(0.05);
    }
  });
});

describe('placeEmbedUrl', () => {
  it('sin API key usa el embed público de Google Maps', () => {
    const url = placeEmbedUrl({ point: SAMANIEGO });
    expect(url.startsWith('https://maps.google.com/maps?')).toBe(true);
    expect(params(url).get('q')).toBe(`${SAMANIEGO.lat},${SAMANIEGO.lng}`);
    expect(params(url).get('output')).toBe('embed');
    expect(params(url).get('hl')).toBe('es');
  });

  it('con API key usa la Maps Embed API oficial', () => {
    const url = placeEmbedUrl({ point: SAMANIEGO, apiKey: 'KEY', zoom: 16 });
    expect(url.startsWith('https://www.google.com/maps/embed/v1/place?')).toBe(true);
    expect(params(url).get('key')).toBe('KEY');
    expect(params(url).get('zoom')).toBe('16');
    expect(params(url).get('language')).toBe('es');
  });
});

describe('directionsEmbedUrl', () => {
  it('sin API key traza la ruta con saddr/daddr', () => {
    const url = directionsEmbedUrl({ origin, destination: SAMANIEGO });
    expect(params(url).get('saddr')).toBe(`${origin.lat},${origin.lng}`);
    expect(params(url).get('daddr')).toBe(`${SAMANIEGO.lat},${SAMANIEGO.lng}`);
    expect(params(url).get('dirflg')).toBe('d');
    expect(params(url).get('output')).toBe('embed');
  });

  it('a pie usa dirflg=w', () => {
    const url = directionsEmbedUrl({ origin, destination: SAMANIEGO, mode: 'walking' });
    expect(params(url).get('dirflg')).toBe('w');
  });

  it('con API key usa el modo directions de la Embed API', () => {
    const url = directionsEmbedUrl({ origin, destination: SAMANIEGO, apiKey: 'KEY' });
    expect(url.startsWith('https://www.google.com/maps/embed/v1/directions?')).toBe(true);
    expect(params(url).get('origin')).toBe(`${origin.lat},${origin.lng}`);
    expect(params(url).get('mode')).toBe('driving');
  });
});

describe('enlaces a Google Maps (Maps URLs)', () => {
  it('navigationUrl abre la navegación paso a paso', () => {
    const url = navigationUrl({ origin, destination: SAMANIEGO, mode: 'walking' });
    expect(url.startsWith('https://www.google.com/maps/dir/?')).toBe(true);
    expect(params(url).get('api')).toBe('1');
    expect(params(url).get('origin')).toBe(`${origin.lat},${origin.lng}`);
    expect(params(url).get('destination')).toBe(`${SAMANIEGO.lat},${SAMANIEGO.lng}`);
    expect(params(url).get('travelmode')).toBe('walking');
    expect(params(url).get('dir_action')).toBe('navigate');
  });

  it('navigationUrl sin origen deja que Google use la ubicación del dispositivo', () => {
    expect(params(navigationUrl({ destination: SAMANIEGO })).has('origin')).toBe(false);
  });

  it('searchUrl y placeUrl codifican la consulta', () => {
    expect(params(searchUrl('restaurantes en Samaniego, Nariño')).get('query')).toBe(
      'restaurantes en Samaniego, Nariño',
    );
    expect(params(placeUrl(SAMANIEGO)).get('query')).toBe(`${SAMANIEGO.lat},${SAMANIEGO.lng}`);
  });
});
