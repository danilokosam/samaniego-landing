import { describe, expect, it } from 'vitest';
import { pickHeroImage, planHeroResize } from '@lib/hero';

const img = (src: string) => ({ src, width: 2560, height: 1440, format: 'jpg' }) as ImageMetadata;

describe('pickHeroImage', () => {
  it('sin foto devuelve undefined (se usa la ilustración)', () => {
    expect(pickHeroImage({})).toBeUndefined();
  });

  it('devuelve la foto encontrada', () => {
    const hero = img('/hero.jpg');
    expect(pickHeroImage({ '/src/assets/images/hero.jpg': hero })).toBe(hero);
  });

  it('prefiere formatos modernos si hay varias', () => {
    const jpg = img('/hero.jpg');
    const webp = img('/hero.webp');
    expect(
      pickHeroImage({ '/src/assets/images/hero.jpg': jpg, '/src/assets/images/hero.webp': webp }),
    ).toBe(webp);
  });
});

describe('planHeroResize', () => {
  it('una foto pequeña se amplía hasta 2560 px de ancho manteniendo la proporción', () => {
    expect(planHeroResize({ width: 1280, height: 720 })).toEqual({
      upscale: true,
      width: 2560,
      height: 1440,
      factor: 2,
      warning: undefined,
    });
  });

  it('una foto ya grande no se amplía', () => {
    expect(planHeroResize({ width: 4000, height: 2667 })).toMatchObject({
      upscale: false,
      width: 4000,
      factor: 1,
    });
  });

  it('avisa si hay que ampliar más de 3×', () => {
    expect(planHeroResize({ width: 640, height: 427 }).warning).toMatch(/calidad/i);
  });
});
