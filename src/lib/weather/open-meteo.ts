/**
 * Clima actual con Open-Meteo (gratuito, sin API key). Datos bajo CC BY 4.0: hay que citar la fuente.
 * https://open-meteo.com/en/docs
 */
import type { GeoPoint } from '@/types';

export type WeatherIcon =
  'sun' | 'cloud-sun' | 'cloud' | 'cloud-fog' | 'cloud-drizzle' | 'cloud-rain' | 'cloud-lightning';

export const WEATHER_ICONS: WeatherIcon[] = [
  'sun',
  'cloud-sun',
  'cloud',
  'cloud-fog',
  'cloud-drizzle',
  'cloud-rain',
  'cloud-lightning',
];

export interface CurrentWeather {
  temperature: number;
  humidity: number;
  /** km/h */
  wind: number;
  high: number;
  low: number;
  condition: string;
  icon: WeatherIcon;
}

export function weatherUrl(point: GeoPoint): string {
  const params = new URLSearchParams({
    latitude: String(point.lat),
    longitude: String(point.lng),
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min',
    timezone: 'America/Bogota',
    forecast_days: '1',
    wind_speed_unit: 'kmh',
  });
  return `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
}

/** Código meteorológico WMO → descripción en español e icono. */
export function describeWeatherCode(code: number): { condition: string; icon: WeatherIcon } {
  if (code === 0) return { condition: 'Despejado', icon: 'sun' };
  if (code === 1 || code === 2) return { condition: 'Parcialmente nublado', icon: 'cloud-sun' };
  if (code === 3) return { condition: 'Nublado', icon: 'cloud' };
  if (code === 45 || code === 48) return { condition: 'Niebla', icon: 'cloud-fog' };
  if (code >= 51 && code <= 57) return { condition: 'Llovizna', icon: 'cloud-drizzle' };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82))
    return { condition: 'Lluvia', icon: 'cloud-rain' };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { condition: 'Nieve', icon: 'cloud' };
  if (code >= 95 && code <= 99) return { condition: 'Tormenta', icon: 'cloud-lightning' };
  return { condition: 'Variable', icon: 'cloud-sun' };
}

const isNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

/** Valida y transforma la respuesta de Open-Meteo. */
export function parseWeather(json: unknown): CurrentWeather {
  const data = json as {
    current?: Record<string, unknown>;
    daily?: { temperature_2m_max?: unknown[]; temperature_2m_min?: unknown[] };
  };
  const current = data?.current ?? {};
  const high = data?.daily?.temperature_2m_max?.[0];
  const low = data?.daily?.temperature_2m_min?.[0];
  const { temperature_2m, relative_humidity_2m, wind_speed_10m, weather_code } = current;

  if (
    !isNumber(temperature_2m) ||
    !isNumber(relative_humidity_2m) ||
    !isNumber(wind_speed_10m) ||
    !isNumber(weather_code) ||
    !isNumber(high) ||
    !isNumber(low)
  ) {
    throw new Error('Respuesta de Open-Meteo incompleta');
  }

  return {
    temperature: Math.round(temperature_2m),
    humidity: Math.round(relative_humidity_2m),
    wind: Math.round(wind_speed_10m),
    high: Math.round(high),
    low: Math.round(low),
    ...describeWeatherCode(weather_code),
  };
}

export async function fetchWeather(
  point: GeoPoint,
  fetchFn: typeof fetch = fetch,
): Promise<CurrentWeather> {
  const response = await fetchFn(weatherUrl(point), { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Open-Meteo respondió ${response.status}`);
  return parseWeather(await response.json());
}
