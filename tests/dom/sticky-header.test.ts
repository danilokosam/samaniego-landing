import { describe, expect, it } from 'vitest';
import SiteHeader from '@components/layout/SiteHeader.astro';
import { initStickyHeader } from '@lib/nav/sticky-header';
import { mountAstro } from '../utils/render';

/** IntersectionObserver controlado manualmente. */
class FakeObserver {
  static last: FakeObserver;
  target?: Element;
  constructor(private callback: IntersectionObserverCallback) {
    FakeObserver.last = this;
  }
  observe(target: Element) {
    this.target = target;
  }
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
  emit(isIntersecting: boolean, top: number) {
    this.callback(
      [
        {
          isIntersecting,
          target: this.target!,
          boundingClientRect: { top },
        } as unknown as IntersectionObserverEntry,
      ],
      this as unknown as IntersectionObserver,
    );
  }
}

async function setup() {
  const { document, screen } = await mountAstro(SiteHeader);
  const root = document.querySelector<HTMLElement>('[data-sticky-root]')!;
  const header = document.querySelector<HTMLElement>('[data-sticky-header]')!;
  initStickyHeader(root, {
    IntersectionObserver: FakeObserver as unknown as typeof IntersectionObserver,
  });
  return { root, header, screen, observer: FakeObserver.last };
}

describe('Menú fijo al hacer scroll', () => {
  it('el header tiene un sentinel observado', async () => {
    const { root, observer } = await setup();
    expect(observer.target).toBe(root.querySelector('[data-sticky-sentinel]'));
  });

  it('al empezar no está fijo', async () => {
    const { header } = await setup();
    expect(header).not.toHaveAttribute('data-stuck');
  });

  it('se fija cuando el header sale por arriba y reserva su altura', async () => {
    const { root, header, observer } = await setup();
    observer.emit(false, -20);
    expect(header).toHaveAttribute('data-stuck');
    expect(root.style.minHeight).toMatch(/px$/);
  });

  it('vuelve a su sitio al subir de nuevo', async () => {
    const { root, header, observer } = await setup();
    observer.emit(false, -20);
    observer.emit(true, 10);
    expect(header).not.toHaveAttribute('data-stuck');
    expect(root.style.minHeight).toBe('');
  });

  it('no se fija si el sentinel queda por debajo de la vista', async () => {
    const { header, observer } = await setup();
    observer.emit(false, 900);
    expect(header).not.toHaveAttribute('data-stuck');
  });

  it('la navegación sigue accesible cuando está fijo', async () => {
    const { screen, observer } = await setup();
    observer.emit(false, -20);
    expect(screen.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument();
  });
});
