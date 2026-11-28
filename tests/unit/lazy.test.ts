import { afterEach, describe, expect, it, vi } from 'vitest';
import { whenNearViewport } from '@lib/dom/when-visible';
import { loadAnimations } from '@lib/animations/loader';

type IOCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

function fakeIntersectionObserver() {
  const instances: Array<{
    cb: IOCallback;
    options: unknown;
    disconnect: ReturnType<typeof vi.fn>;
  }> = [];
  class FakeIO {
    disconnect = vi.fn();
    observe = vi.fn();
    constructor(
      public cb: IOCallback,
      public options: unknown,
    ) {
      instances.push(this);
    }
  }
  vi.stubGlobal('IntersectionObserver', FakeIO);
  return instances;
}

afterEach(() => vi.unstubAllGlobals());

describe('whenNearViewport', () => {
  it('ejecuta el callback una sola vez cuando el elemento se acerca al viewport', () => {
    const io = fakeIntersectionObserver();
    const cb = vi.fn();
    whenNearViewport({} as Element, cb, { rootMargin: '300px' });

    expect(cb).not.toHaveBeenCalled();
    expect(io[0]!.options).toMatchObject({ rootMargin: '300px' });

    io[0]!.cb([{ isIntersecting: false }]);
    expect(cb).not.toHaveBeenCalled();

    io[0]!.cb([{ isIntersecting: true }]);
    io[0]!.cb([{ isIntersecting: true }]);
    expect(cb).toHaveBeenCalledTimes(1);
    expect(io[0]!.disconnect).toHaveBeenCalled();
  });

  it('sin IntersectionObserver, ejecuta el callback de inmediato', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const cb = vi.fn();
    whenNearViewport({} as Element, cb);
    expect(cb).toHaveBeenCalledTimes(1);
  });
});

describe('loadAnimations (GSAP solo para parallax)', () => {
  it('con movimiento reducido no descarga GSAP', async () => {
    const importer = vi.fn();
    const loaded = await loadAnimations({ reducedMotion: true, hasParallax: true, importer });
    expect(loaded).toBe(false);
    expect(importer).not.toHaveBeenCalled();
  });

  it('sin elementos con parallax tampoco lo descarga', async () => {
    const importer = vi.fn();
    const loaded = await loadAnimations({ reducedMotion: false, hasParallax: false, importer });
    expect(loaded).toBe(false);
    expect(importer).not.toHaveBeenCalled();
  });

  it('con parallax, importa GSAP bajo demanda y lo inicializa', async () => {
    const init = vi.fn();
    const importer = vi.fn(async () => ({ initParallax: init }));
    const loaded = await loadAnimations({ reducedMotion: false, hasParallax: true, importer });
    expect(loaded).toBe(true);
    expect(importer).toHaveBeenCalledTimes(1);
    expect(init).toHaveBeenCalledTimes(1);
  });
});
