import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import FluidBackdrop from '@components/art/FluidBackdrop.astro';
import Home from '@/pages/index.astro';
import NewsList from '@/pages/noticias/[...page].astro';
import FestivitiesPage from '@/pages/fiestas.astro';
import { renderAstro } from '../utils/render';

const css = readFileSync('src/styles/utilities.css', 'utf-8');
const block = (name: string) => {
  const start = css.indexOf(`@utility ${name} {`);
  return start === -1 ? '' : css.slice(start, css.indexOf('\n}', start));
};

describe('Cards de vidrio esmerilado (frosted glass)', () => {
  it.each(['glass', 'glass-strong'])('%s es vidrio esmerilado claro con brillo', (name) => {
    const rules = block(name);
    expect(rules).toMatch(/background-image:\s*linear-gradient\([^;]*rgb\(255 255 255/);
    expect(rules).toMatch(/backdrop-filter:\s*blur\(var\(--blur-frost\)\)\s*saturate\(160%\)/);
    expect(rules).toMatch(/border:\s*1px solid rgb\(255 255 255 \/ 0\.28\)/);
    expect(rules).toMatch(/inset 0 1px 0 rgb\(255 255 255 \/ 0\.35\)/);
  });
});

describe('Fondo de degradado fluido', () => {
  it('es decorativo y tiene varias manchas de color animadas', async () => {
    const { document } = await renderAstro(FluidBackdrop);
    const root = document.querySelector('[data-fluid-backdrop]')!;
    expect(root).toHaveAttribute('aria-hidden', 'true');
    expect(root.querySelectorAll('.fluid-blob').length).toBeGreaterThanOrEqual(4);
  });

  it('se detiene con prefers-reduced-motion', () => {
    const source = readFileSync('src/components/art/FluidBackdrop.astro', 'utf-8');
    expect(source).toMatch(/prefers-reduced-motion:\s*reduce\)[\s\S]*animation:\s*none/);
  });

  it.each([
    ['inicio (noticias y fiestas)', () => renderAstro(Home), 2],
    ['/noticias', () => renderAstro(NewsList, { props: { pageNumber: 1 } }), 1],
    ['/fiestas', () => renderAstro(FestivitiesPage), 1],
  ] as const)('aparece detrás de las cards en %s', async (_, render, min) => {
    const { document } = await render();
    expect(document.querySelectorAll('[data-fluid-backdrop]').length).toBeGreaterThanOrEqual(min);
  });
});
