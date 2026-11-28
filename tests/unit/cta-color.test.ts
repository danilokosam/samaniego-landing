import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const tokens = readFileSync('src/styles/tokens.css', 'utf-8');
const utilities = readFileSync('src/styles/utilities.css', 'utf-8');
const button = readFileSync('src/components/ui/Button.astro', 'utf-8');
const actionBar = readFileSync('src/components/sections/ActionBar.astro', 'utf-8');

describe('Acciones principales ("Cómo llegar", "Usar mi ubicación"…)', () => {
  it('son sólidas en papel claro con texto tinta: sin vidrio azul ni degradados con brillo', () => {
    expect(tokens).toMatch(/--color-cta:\s*#f4f2ed/);
    expect(tokens).toMatch(/--color-cta-hover:\s*#ffffff/);
    expect(tokens).toMatch(/--color-cta-ink:\s*#1b2230/);
    expect(button).toMatch(/primary:\s*'bg-cta text-cta-ink [^']*hover:bg-cta-hover/);
    expect(button).not.toMatch(/liquid-glass-tint/);
    expect(utilities).not.toMatch(/@utility liquid-glass-tint|@utility bg-primary-gradient/);
  });

  it('esquinas moderadas (10px), no píldora', () => {
    expect(tokens).toMatch(/--radius-button:\s*0\.625rem/);
    expect(button).toMatch(/rounded-button/);
    expect(button).not.toMatch(/rounded-full/);
  });

  it('la barra "Cómo llegar" del inicio usa el mismo estilo sólido', () => {
    expect(actionBar).not.toMatch(/bg-primary-gradient|shadow-blue/);
    expect(actionBar).toMatch(/bg-cta text-cta-ink/);
  });

  it('una sombra neutra y discreta (sin halo azul)', () => {
    expect(tokens).toMatch(/--shadow-cta:\s*0 6px 18px -8px rgb\(0 0 0 \/ 0\.5\)/);
  });
});
