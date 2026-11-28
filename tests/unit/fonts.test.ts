import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const tokens = readFileSync('src/styles/tokens.css', 'utf-8');
const global = readFileSync('src/styles/global.css', 'utf-8');
const pkg = JSON.parse(readFileSync('package.json', 'utf-8')) as {
  dependencies: Record<string, string>;
};

describe('Tipografía', () => {
  it('titulares en Playfair Display (serif editorial legible)', () => {
    expect(tokens).toMatch(/--font-display:\s*'Playfair Display Variable'/);
    expect(global).toContain("@import '@fontsource-variable/playfair-display'");
    expect(pkg.dependencies['@fontsource-variable/playfair-display']).toBeDefined();
  });

  it('texto e interfaz en Inter', () => {
    expect(tokens).toMatch(/--font-sans:\s*'Inter Variable'/);
    expect(global).toContain("@import '@fontsource-variable/inter'");
  });

  it('ya no carga Cormorant Garamond', () => {
    expect(global).not.toContain('cormorant');
    expect(pkg.dependencies['@fontsource-variable/cormorant-garamond']).toBeUndefined();
  });
});
