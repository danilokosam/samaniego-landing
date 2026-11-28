import { describe, expect, it } from 'vitest';
import SamaniegoScene from '@components/art/SamaniegoScene.astro';
import SceneBackground from '@components/layout/SceneBackground.astro';
import { renderAstro } from '../utils/render';

describe('SamaniegoScene — ilustración animada original', () => {
  it('es decorativa (oculta a lectores de pantalla)', async () => {
    const { document } = await renderAstro(SamaniegoScene);
    const svg = document.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
  });

  it.each(['montanas', 'terrazas', 'parroquia', 'parque', 'estadio', 'carretera'])(
    'incluye el elemento icónico "%s"',
    async (landmark) => {
      const { document } = await renderAstro(SamaniegoScene);
      expect(document.querySelector(`[data-landmark="${landmark}"]`)).not.toBeNull();
    },
  );

  it('tiene capas animadas (estrellas, nubes, ventanas y tráfico)', async () => {
    const { document } = await renderAstro(SamaniegoScene);
    expect(document.querySelectorAll('.scene-twinkle').length).toBeGreaterThan(10);
    expect(document.querySelectorAll('.scene-drift').length).toBeGreaterThan(1);
    expect(document.querySelectorAll('[class*="scene-flicker"]').length).toBeGreaterThan(5);
    expect(document.querySelectorAll('.scene-car animateMotion').length).toBeGreaterThan(0);
  });

  it('es determinista (mismo resultado en cada build)', async () => {
    const a = await renderAstro(SamaniegoScene);
    const b = await renderAstro(SamaniegoScene);
    expect(a.html).toBe(b.html);
  });

  it('sin foto, el fondo es la ilustración estática (sin animaciones)', async () => {
    const { document } = await renderAstro(SceneBackground, { props: { image: null } });
    const svg = document.querySelector('svg.samaniego-scene')!;
    expect(svg).toHaveClass('is-static');
    expect(document.querySelector('.scene-car')).toBeNull();
    expect(document.querySelector('img')).toBeNull();
  });

  it('en modo estático no incluye tráfico animado', async () => {
    const { document } = await renderAstro(SamaniegoScene, { props: { animated: false } });
    expect(document.querySelectorAll('animateMotion')).toHaveLength(0);
  });
});
