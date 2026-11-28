/**
 * Comportamiento en cliente de /mapa: pedir ubicación, trazar ruta y abrir la navegación.
 * El marcado es el real (página renderizada); la geolocalización es un doble controlado.
 */
import { describe, expect, it, vi } from 'vitest';
import { waitFor as baseWaitFor } from '@testing-library/dom';
import MapPage from '@/pages/mapa.astro';
import { destinations } from '@config/location';
import { initDirections } from '@lib/maps/directions';
import { mountAstro } from '../utils/render';

const origin = { latitude: 1.2136, longitude: -77.2811, accuracy: 20 };

function geolocationThatReturns(result: { coords?: typeof origin; code?: number }) {
  return {
    getCurrentPosition: vi.fn((ok: PositionCallback, fail?: PositionErrorCallback | null) => {
      if (result.coords)
        ok({ coords: result.coords, timestamp: 0 } as unknown as GeolocationPosition);
      else fail?.({ code: result.code ?? 1, message: '' } as GeolocationPositionError);
    }),
  } as unknown as Geolocation;
}

type Mounted = Awaited<ReturnType<typeof mountAstro>>;
let screen: Mounted['screen'];
let document: Document;

async function mount(geolocation: Geolocation | undefined) {
  const mounted = await mountAstro(MapPage);
  ({ screen, document } = mounted);
  const root = document.querySelector<HTMLElement>('[data-directions]');
  if (!root) throw new Error('No se encontró [data-directions]');
  initDirections(root, { geolocation });
  return { user: mounted.user, iframe: screen.getByTitle('Mapa de Samaniego en Google Maps') };
}

/** waitFor observando el documento montado (no hay `document` global en entorno node). */
const waitFor = (callback: () => void) => baseWaitFor(callback, { container: document.body });

const src = (el: HTMLElement) => decodeURIComponent(el.getAttribute('src') ?? '');

describe('Cómo llegar — en cliente', () => {
  it('con permiso: traza la ruta y muestra el enlace de navegación', async () => {
    const { user, iframe } = await mount(geolocationThatReturns({ coords: origin }));
    await user.click(screen.getByRole('button', { name: /usar mi ubicación/i }));

    await waitFor(() =>
      expect(src(iframe)).toContain(`saddr=${origin.latitude},${origin.longitude}`),
    );
    const first = destinations[0]!;
    expect(src(iframe)).toContain(`daddr=${first.lat},${first.lng}`);

    const navigate = screen.getByRole('link', { name: /iniciar navegación/i });
    expect(navigate).not.toHaveAttribute('hidden');
    expect(decodeURIComponent(navigate.getAttribute('href') ?? '')).toContain(
      `origin=${origin.latitude},${origin.longitude}`,
    );
    expect(screen.getByRole('status')).toHaveTextContent(/ruta desde tu ubicación/i);
  });

  it('al cambiar destino o modo con ubicación conocida, recalcula la ruta', async () => {
    const { user, iframe } = await mount(geolocationThatReturns({ coords: origin }));
    await user.click(screen.getByRole('button', { name: /usar mi ubicación/i }));
    await waitFor(() => expect(src(iframe)).toContain('saddr='));

    const last = destinations.at(-1)!;
    await user.selectOptions(screen.getByLabelText('Destino'), last.id);
    expect(src(iframe)).toContain(`daddr=${last.lat},${last.lng}`);

    await user.click(screen.getByLabelText('A pie'));
    expect(src(iframe)).toContain('dirflg=w');
    expect(
      screen.getByRole('link', { name: /iniciar navegación/i }).getAttribute('href'),
    ).toContain('travelmode=walking');
  });

  it('sin ubicación, cambiar el destino centra el mapa en él', async () => {
    const { user, iframe } = await mount(geolocationThatReturns({ coords: origin }));
    const last = destinations.at(-1)!;
    await user.selectOptions(screen.getByLabelText('Destino'), last.id);
    expect(src(iframe)).toContain(`q=${last.lat},${last.lng}`);
    expect(src(iframe)).not.toContain('saddr=');
  });

  it('si se deniega el permiso, lo explica y no muestra la navegación', async () => {
    const { user, iframe } = await mount(geolocationThatReturns({ code: 1 }));
    const before = src(iframe);
    await user.click(screen.getByRole('button', { name: /usar mi ubicación/i }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/permiso/i));
    expect(src(iframe)).toBe(before);
    expect(document.querySelector('[data-directions-navigate]')).toHaveAttribute('hidden');
    expect(screen.getByRole('button', { name: /usar mi ubicación/i })).not.toBeDisabled();
  });

  it('sin soporte de geolocalización, avisa al usuario', async () => {
    const { user } = await mount(undefined);
    await user.click(screen.getByRole('button', { name: /usar mi ubicación/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/navegador/i));
  });
});
