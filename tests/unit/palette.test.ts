import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const tokens = readFileSync('src/styles/tokens.css', 'utf-8');
const color = (name: string) =>
  tokens.match(new RegExp(`--color-${name}:\s*([^;]+);`))?.[1]?.trim();

describe('Paleta (inspirada en la web de referencia: crepúsculo, papel y coral)', () => {
  it('fondos azul crepúsculo', () => {
    expect(color('deep')).toBe('#1a2230');
    expect(color('slate')).toBe('#2c3e57');
  });

  it('secciones claras tipo papel con texto oscuro', () => {
    expect(color('paper')).toBe('#ecebe7');
    expect(color('ink-dark')).toBe('#1b2230');
    expect(color('ink-dark-muted')).toBeDefined();
  });

  it('acento cálido coral (antes "gold")', () => {
    expect(color('accent')).toBe('#e8836b');
    expect(color('gold')).toBeUndefined();
  });

  it('ya no quedan clases con el token gold', () => {
    const hits = execSync(
      'git grep -n -E "(text|bg|from|via|to|border|fill)-gold|--color-gold" -- src || true',
      {
        encoding: 'utf-8',
      },
    );
    expect(hits.trim()).toBe('');
  });
});
