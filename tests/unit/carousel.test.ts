import { describe, expect, it } from 'vitest';
import { positionFor, relativeOffset, swipeDirection } from '@lib/carousel';
import { gallery } from '@data/gallery';

describe('relativeOffset (carrusel circular)', () => {
  it('calcula la distancia más corta al activo', () => {
    expect(relativeOffset(0, 0, 7)).toBe(0);
    expect(relativeOffset(1, 0, 7)).toBe(1);
    expect(relativeOffset(6, 0, 7)).toBe(-1);
    expect(relativeOffset(5, 0, 7)).toBe(-2);
    expect(relativeOffset(0, 6, 7)).toBe(1);
    expect(relativeOffset(3, 0, 7)).toBe(3);
  });
});

describe('positionFor', () => {
  it('solo el activo y sus vecinos son visibles', () => {
    expect(positionFor(0)).toBe('0');
    expect(positionFor(-1)).toBe('-1');
    expect(positionFor(2)).toBe('2');
    expect(positionFor(3)).toBe('hidden');
    expect(positionFor(-4)).toBe('hidden');
  });
});

describe('swipeDirection', () => {
  it('arrastrar a la izquierda avanza, a la derecha retrocede', () => {
    expect(swipeDirection(-120)).toBe(1);
    expect(swipeDirection(90)).toBe(-1);
  });

  it('movimientos cortos no cambian de imagen (es un clic)', () => {
    expect(swipeDirection(20)).toBe(0);
    expect(swipeDirection(-30)).toBe(0);
  });
});

describe('galería de fiestas (licencias)', () => {
  it('tiene varias imágenes de las dos fiestas', () => {
    expect(gallery.length).toBeGreaterThanOrEqual(5);
    expect(new Set(gallery.map((g) => g.festivity))).toEqual(
      new Set(['concurso-departamental-de-bandas', 'carnaval-de-negros-y-blancos']),
    );
  });

  it.each(gallery.map((g) => [g.id, g] as const))(
    '%s tiene licencia libre y crédito completo',
    (_, g) => {
      expect(g.alt.length).toBeGreaterThan(15);
      expect(g.author.length).toBeGreaterThan(1);
      expect(g.license).toMatch(/^(CC0|CC BY(-SA)? \d\.\d)$/);
      expect(g.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\//);
      expect(g.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(g.place.length).toBeGreaterThan(2);
    },
  );
});
