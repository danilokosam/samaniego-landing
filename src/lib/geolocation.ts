/**
 * Geolocalización del navegador como Promise, con errores tipados y mensajes en español.
 * La ubicación nunca sale del navegador salvo en la URL de Google Maps que se construye para la ruta.
 */
import type { GeoPoint } from '@/types';

export type GeolocationFailureReason = 'denied' | 'unavailable' | 'timeout' | 'unsupported';

export class GeolocationFailure extends Error {
  constructor(public readonly reason: GeolocationFailureReason) {
    super(geolocationErrorMessage(reason));
    this.name = 'GeolocationFailure';
  }
}

const REASON_BY_CODE: Record<number, GeolocationFailureReason> = {
  1: 'denied',
  2: 'unavailable',
  3: 'timeout',
};

export interface UserPosition extends GeoPoint {
  /** Precisión en metros. */
  accuracy: number;
}

/**
 * Pide la ubicación actual. Recibe la API explícitamente (`navigator.geolocation` en el navegador)
 * para poder probarla con dobles; `undefined` = navegador sin soporte.
 */
export function getCurrentPosition(
  geolocation: Geolocation | undefined,
  options: PositionOptions = { enableHighAccuracy: true, timeout: 15_000, maximumAge: 60_000 },
): Promise<UserPosition> {
  return new Promise((resolve, reject) => {
    if (!geolocation) {
      reject(new GeolocationFailure('unsupported'));
      return;
    }
    geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ lat: coords.latitude, lng: coords.longitude, accuracy: coords.accuracy }),
      (error) => reject(new GeolocationFailure(REASON_BY_CODE[error.code] ?? 'unavailable')),
      options,
    );
  });
}

export function geolocationErrorMessage(reason: GeolocationFailureReason): string {
  switch (reason) {
    case 'denied':
      return 'No diste permiso de ubicación. Actívalo en la configuración del navegador (icono junto a la dirección) y vuelve a intentarlo.';
    case 'unavailable':
      return 'No pudimos determinar tu ubicación. Revisa que el GPS o la conexión estén activos.';
    case 'timeout':
      return 'La ubicación tardó demasiado en responder. Inténtalo de nuevo.';
    case 'unsupported':
      return 'Tu navegador no permite obtener la ubicación. Usa "Abrir en Google Maps" para trazar la ruta.';
  }
}
