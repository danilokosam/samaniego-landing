import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { within } from '@testing-library/dom';
import Carousel from '@components/blocks/Carousel.astro';
import FestivitiesPage from '@/pages/fiestas.astro';
import Home from '@/pages/index.astro';
import { gallery } from '@data/gallery';
import { initCarousel } from '@lib/carousel';
import { mountAstro, renderAstro } from '../utils/render';

const props = { items: gallery, label: 'Galería de fiestas' };

async function setup(options: { reducedMotion?: boolean } = {}) {
  const mounted = await mountAstro(Carousel, { props });
  const root = mounted.document.querySelector<HTMLElement>('[data-carousel]')!;
  const controller = initCarousel(root, {
    interval: 5000,
    reducedMotion: options.reducedMotion ?? false,
  });
  const slides = () => Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
  const active = () => slides().findIndex((s) => s.dataset.pos === '0');
  return { ...mounted, root, controller, slides, active };
}

describe('Carousel — marcado', () => {
  it('es un carrusel accesible con una diapositiva por imagen', async () => {
    const { screen } = await renderAstro(Carousel, { props });
    const region = screen.getByRole('region', { name: 'Galería de fiestas' });
    expect(region).toHaveAttribute('aria-roledescription', 'carrusel');
    expect(within(region).getAllByRole('group', { hidden: true })).toHaveLength(gallery.length);
    expect(within(region).getByRole('button', { name: 'Imagen anterior' })).toBeInTheDocument();
    expect(within(region).getByRole('button', { name: 'Imagen siguiente' })).toBeInTheDocument();
    expect(within(region).getByRole('button', { name: 'Pausar' })).toBeInTheDocument();
  });

  it('acredita cada foto bajo la imagen (autor, licencia y fuente)', async () => {
    const { screen } = await renderAstro(Carousel, { props });
    for (const image of gallery) {
      expect(
        screen.getAllByText(`Foto: ${image.author} · ${image.license}`, { exact: false })[0],
      ).toBeInTheDocument();
      const hrefs = screen
        .getAllByRole('link', { name: new RegExp(`fuente.*${image.author}`, 'i'), hidden: true })
        .map((a) => a.getAttribute('href'));
      expect(hrefs).toContain(image.sourceUrl);
    }
  });
});

describe('Carousel — comportamiento', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('empieza en la primera imagen con sus vecinas a los lados', async () => {
    const { slides, active } = await setup();
    expect(active()).toBe(0);
    expect(slides()[1]!.dataset.pos).toBe('1');
    expect(slides().at(-1)!.dataset.pos).toBe('-1');
    expect(slides()[0]).not.toHaveAttribute('aria-hidden');
    expect(slides()[1]).toHaveAttribute('aria-hidden', 'true');
  });

  it('precarga solo las fotos cercanas a la activa (el resto sigue en diferido)', async () => {
    const { slides, controller } = await setup();
    const loading = () => slides().map((s) => s.querySelector('img')!.getAttribute('loading'));
    const total = slides().length;
    expect(loading()[0]).toBe('eager');
    expect(loading()[1]).toBe('eager');
    expect(loading()[total - 1]).toBe('eager');
    expect(loading()[3]).toBe('lazy');
    controller.next();
    controller.next();
    expect(loading()[3]).toBe('eager');
    controller.destroy();
  });

  it('avanza solo cada 5 segundos', async () => {
    const { active } = await setup();
    vi.advanceTimersByTime(5000);
    expect(active()).toBe(1);
    vi.advanceTimersByTime(5000);
    expect(active()).toBe(2);
  });

  it('fuera de pantalla deja de girar (no gasta CPU) y vuelve al reaparecer', async () => {
    const { controller, active } = await setup();
    controller.setVisible(false);
    vi.advanceTimersByTime(15000);
    expect(active()).toBe(0);
    controller.setVisible(true);
    vi.advanceTimersByTime(5000);
    expect(active()).toBe(1);
    controller.destroy();
  });

  it('si el usuario lo pausó, al reaparecer sigue pausado', async () => {
    const { controller, active } = await setup();
    controller.pause();
    controller.setVisible(false);
    controller.setVisible(true);
    vi.advanceTimersByTime(10000);
    expect(active()).toBe(0);
    expect(controller.paused).toBe(true);
    controller.destroy();
  });

  it('las laterales se oscurecen con una capa de opacidad, no con filter (barato para la GPU)', async () => {
    const { readFile } = await import('node:fs/promises');
    const source = await readFile('src/components/blocks/Carousel.astro', 'utf8');
    const styles = source.slice(source.indexOf('<style>'));
    expect(styles).not.toMatch(/filter/);
    expect(styles).toMatch(/\[data-slide-media\]::after/);
  });

  it('al hacer clic en la imagen se pausa, y otro clic la reanuda', async () => {
    const { root, active, screen } = await setup();
    const current = root.querySelector<HTMLElement>(
      '[data-slide][data-pos="0"] [data-slide-media]',
    )!;
    current.click();
    vi.advanceTimersByTime(15000);
    expect(active()).toBe(0);
    expect(screen.getByRole('button', { name: 'Reanudar' })).toBeInTheDocument();
    current.click();
    vi.advanceTimersByTime(5000);
    expect(active()).toBe(1);
  });

  it('el botón de pausa también detiene y reanuda', async () => {
    const { active, screen } = await setup();
    screen.getByRole('button', { name: 'Pausar' }).click();
    vi.advanceTimersByTime(10000);
    expect(active()).toBe(0);
    screen.getByRole('button', { name: 'Reanudar' }).click();
    vi.advanceTimersByTime(5000);
    expect(active()).toBe(1);
  });

  it('flechas, puntos y teclado navegan (circular)', async () => {
    const { root, active, screen } = await setup();
    screen.getByRole('button', { name: 'Imagen anterior' }).click();
    expect(active()).toBe(gallery.length - 1);
    screen.getByRole('button', { name: 'Imagen siguiente' }).click();
    expect(active()).toBe(0);
    screen.getByRole('button', { name: 'Ir a la imagen 3' }).click();
    expect(active()).toBe(2);
    expect(screen.getByRole('button', { name: 'Ir a la imagen 3' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    root.dispatchEvent(
      new root.ownerDocument.defaultView!.KeyboardEvent('keydown', { key: 'ArrowRight' }),
    );
    expect(active()).toBe(3);
  });

  it('arrastrar hacia la izquierda pasa a la siguiente sin pausar', async () => {
    const { root, active, controller } = await setup();
    const stage = root.querySelector<HTMLElement>('[data-carousel-stage]')!;
    const View = root.ownerDocument.defaultView!;
    stage.dispatchEvent(
      new View.PointerEvent('pointerdown', { clientX: 400, bubbles: true, pointerId: 1 }),
    );
    stage.dispatchEvent(
      new View.PointerEvent('pointermove', { clientX: 300, bubbles: true, pointerId: 1 }),
    );
    stage.dispatchEvent(
      new View.PointerEvent('pointerup', { clientX: 250, bubbles: true, pointerId: 1 }),
    );
    expect(active()).toBe(1);
    expect(controller.paused).toBe(false);
  });

  it('con movimiento reducido no avanza solo', async () => {
    const { active, screen } = await setup({ reducedMotion: true });
    vi.advanceTimersByTime(20000);
    expect(active()).toBe(0);
    expect(screen.getByRole('button', { name: 'Reanudar' })).toBeInTheDocument();
  });
});

describe('Ubicación del carrusel', () => {
  it('no aparece en /fiestas', async () => {
    const { screen } = await renderAstro(FestivitiesPage);
    expect(screen.queryByRole('region', { name: 'Galería de fiestas' })).not.toBeInTheDocument();
  });

  it('se mantiene en el inicio', async () => {
    const { screen } = await renderAstro(Home);
    expect(screen.getByRole('region', { name: 'Galería de fiestas' })).toBeInTheDocument();
  });
});
