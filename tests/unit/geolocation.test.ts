import { describe, expect, it, vi } from 'vitest';
import { GeolocationFailure, geolocationErrorMessage, getCurrentPosition } from '@lib/geolocation';

function fakeGeolocation(result: {
  coords?: { latitude: number; longitude: number; accuracy: number };
  code?: number;
}) {
  return {
    getCurrentPosition: vi.fn((success: PositionCallback, error?: PositionErrorCallback | null) => {
      if (result.coords)
        success({ coords: result.coords, timestamp: Date.now() } as GeolocationPosition);
      else error?.({ code: result.code ?? 2, message: 'x' } as GeolocationPositionError);
    }),
  } as unknown as Geolocation;
}

describe('getCurrentPosition', () => {
  it('resuelve con lat/lng/precisión', async () => {
    const geo = fakeGeolocation({ coords: { latitude: 1.2, longitude: -77.3, accuracy: 15 } });
    await expect(getCurrentPosition(geo)).resolves.toEqual({ lat: 1.2, lng: -77.3, accuracy: 15 });
  });

  it('pide alta precisión con timeout', async () => {
    const geo = fakeGeolocation({ coords: { latitude: 1, longitude: 1, accuracy: 1 } });
    await getCurrentPosition(geo);
    const options = vi.mocked(geo.getCurrentPosition).mock.calls[0]?.[2];
    expect(options).toMatchObject({ enableHighAccuracy: true });
    expect(options?.timeout).toBeGreaterThan(0);
  });

  it.each([
    [1, 'denied'],
    [2, 'unavailable'],
    [3, 'timeout'],
  ] as const)('el código %i se traduce a "%s"', async (code, reason) => {
    const promise = getCurrentPosition(fakeGeolocation({ code }));
    await expect(promise).rejects.toBeInstanceOf(GeolocationFailure);
    await expect(promise).rejects.toMatchObject({ reason });
  });

  it('falla con "unsupported" si el navegador no tiene geolocalización', async () => {
    await expect(getCurrentPosition(undefined)).rejects.toMatchObject({ reason: 'unsupported' });
  });
});

describe('geolocationErrorMessage', () => {
  it.each(['denied', 'unavailable', 'timeout', 'unsupported'] as const)(
    'tiene un mensaje en español para "%s"',
    (reason) => {
      expect(geolocationErrorMessage(reason)).toMatch(/[a-záéíóúñ]{4,}/i);
    },
  );

  it('explica cómo reactivar el permiso cuando se deniega', () => {
    expect(geolocationErrorMessage('denied')).toMatch(/permiso/i);
  });
});
