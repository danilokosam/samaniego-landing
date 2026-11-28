import { describe, expect, it } from 'vitest';
import { Window } from 'happy-dom';
import Carousel from '@components/blocks/Carousel.astro';
import MapEmbed from '@components/blocks/MapEmbed.astro';
import NewsCard from '@components/blocks/NewsCard.astro';
import Home from '@/pages/index.astro';
import { gallery } from '@data/gallery';
import { SAMANIEGO } from '@config/location';
import { getSortedNews } from '@lib/news';
import { initSkeletons } from '@lib/dom/skeleton';
import { initWeather } from '@lib/weather/weather-card';
import { mountAstro, renderAstro } from '../utils/render';

describe('Skeletons — marcado', () => {
  it('las fotos de las cards de noticias tienen skeleton', async () => {
    const { document } = await renderAstro(NewsCard, { props: { ...getSortedNews()[0]! } });
    const img = document.querySelector('img')!;
    const wrapper = img.closest('[data-skeleton]');
    expect(wrapper).not.toBeNull();
    expect(wrapper!.className).toMatch(/\bskeleton\b/);
  });

  it('las diapositivas del carrusel tienen skeleton', async () => {
    const { document } = await renderAstro(Carousel, {
      props: { items: gallery, label: 'Galería' },
    });
    for (const media of document.querySelectorAll('[data-slide-media]')) {
      expect(media.hasAttribute('data-skeleton')).toBe(true);
    }
  });

  it('la noticia destacada del inicio tiene skeleton', async () => {
    const { document } = await renderAstro(Home);
    const featured = document.querySelector('img[sizes*="50vw"]')!;
    expect(featured.closest('[data-skeleton]')).not.toBeNull();
  });

  it('los mapas muestran un skeleton con aviso de carga', async () => {
    const { document } = await renderAstro(MapEmbed, {
      props: { point: SAMANIEGO, title: 'Mapa de Samaniego' },
    });
    const wrapper = document.querySelector('iframe')!.closest('[data-skeleton]')!;
    expect(wrapper).not.toBeNull();
    expect(wrapper.textContent).toMatch(/Cargando mapa/);
  });

  it('el clima empieza en estado de carga', async () => {
    const { document } = await renderAstro(Home);
    expect(document.querySelector('[data-weather]')!.getAttribute('data-state')).toBe('loading');
  });
});

const ev = (document: Document, type: string) =>
  new (document.defaultView as unknown as typeof globalThis).Event(type);

describe('initSkeletons', () => {
  function dom(html: string) {
    const window = new Window({ url: 'http://localhost/' });
    const document = window.document as unknown as Document;
    document.body.innerHTML = html;
    return document;
  }

  it('marca el contenedor como cargado cuando llega la imagen', () => {
    const document = dom('<div data-skeleton class="skeleton"><img alt="" src="x.webp"></div>');
    initSkeletons(document);
    const wrapper = document.querySelector<HTMLElement>('[data-skeleton]')!;
    expect(wrapper.dataset.loaded).toBeUndefined();
    document.querySelector('img')!.dispatchEvent(ev(document, 'load'));
    expect(wrapper.dataset.loaded).toBe('');
  });

  it('también si falla (no deja el skeleton eterno) y con iframes', () => {
    const document = dom(
      '<div data-skeleton id="a"><img alt="" src="x.webp"></div><div data-skeleton id="b"><iframe title="m"></iframe></div>',
    );
    initSkeletons(document);
    document.querySelector('img')!.dispatchEvent(ev(document, 'error'));
    document.querySelector('iframe')!.dispatchEvent(ev(document, 'load'));
    expect(document.getElementById('a')!.dataset.loaded).toBe('');
    expect(document.getElementById('b')!.dataset.loaded).toBe('');
  });

  it('las imágenes ya cargadas (caché) se marcan al instante', () => {
    const document = dom('<div data-skeleton><img alt="" src="x.webp"></div>');
    const img = document.querySelector('img')!;
    Object.defineProperty(img, 'complete', { value: true });
    Object.defineProperty(img, 'naturalWidth', { value: 800 });
    initSkeletons(document);
    expect(document.querySelector<HTMLElement>('[data-skeleton]')!.dataset.loaded).toBe('');
  });
});

describe('Clima — skeleton', () => {
  it('pasa a "ready" al recibir datos y a "error" si falla', async () => {
    const ok = await mountAstro(Home);
    const root = ok.document.querySelector<HTMLElement>('[data-weather]')!;
    await initWeather(root, {
      fetchWeather: async () => ({
        temperature: 18,
        feelsLike: 16,
        humidity: 72,
        wind: 8,
        high: 21,
        low: 12,
        condition: 'Lluvia',
        icon: 'cloud-rain' as const,
        rainChance: 65,
        uvIndex: 7,
        sunrise: '05:58',
        sunset: '18:07',
        hourly: [],
      }),
    });
    expect(root.dataset.state).toBe('ready');

    const ko = await mountAstro(Home);
    const root2 = ko.document.querySelector<HTMLElement>('[data-weather]')!;
    await initWeather(root2, {
      fetchWeather: async () => {
        throw new Error('sin red');
      },
    });
    expect(root2.dataset.state).toBe('error');
  });
});
