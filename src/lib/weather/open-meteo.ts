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

export interface HourlyForecast {
  /** Hora local "HH:MM". */
  time: string;
  temperature: number;
  icon: WeatherIcon;
}

export interface CurrentWeather {
  temperature: number;
  /** Sensación térmica (°C). */
  feelsLike: number;
  humidity: number;
  /** km/h */
  wind: number;
  high: number;
  low: number;
  condition: string;
  icon: WeatherIcon;
  /** Probabilidad máxima de lluvia del día (%). */
  rainChance: number;
  /** Índice UV máximo del día. */
  uvIndex: number;
  sunrise: string;
  sunset: string;
  /** Próximas 4 horas. */
  hourly: HourlyForecast[];
}

/** Nivel del índice UV según la escala de la OMS. */
export function uvLevel(uv: number): string {
  if (uv < 3) return 'Bajo';
  if (uv < 6) return 'Moderado';
  if (uv < 8) return 'Alto';
  if (uv < 11) return 'Muy alto';
  return 'Extremo';
}

export function weatherUrl(point: GeoPoint): string {
  const params = new URLSearchParams({
    latitude: String(point.lat),
    longitude: String(point.lng),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
    daily:
      'temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset',
    hourly: 'temperature_2m,weather_code',
    forecast_hours: '8',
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

const hhmm = (isoLocal: unknown): string =>
  typeof isoLocal === 'string' && isoLocal.length >= 16 ? isoLocal.slice(11, 16) : '—';

/** Valida y transforma la respuesta de Open-Meteo. */
export function parseWeather(json: unknown): CurrentWeather {
  const data = json as {
    current?: Record<string, unknown>;
    daily?: Record<string, unknown[] | undefined>;
    hourly?: { time?: unknown[]; temperature_2m?: unknown[]; weather_code?: unknown[] };
  };
  const current = data?.current ?? {};
  const daily = data?.daily ?? {};
  const first = (key: string) => daily[key]?.[0];
  const high = first('temperature_2m_max');
  const low = first('temperature_2m_min');
  const {
    temperature_2m,
    apparent_temperature,
    relative_humidity_2m,
    wind_speed_10m,
    weather_code,
  } = current;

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

  // Próximas 4 horas posteriores a la hora actual.
  const times = data?.hourly?.time ?? [];
  const now = typeof current.time === 'string' ? current.time : '';
  const start = Math.max(
    0,
    times.findIndex((t) => typeof t === 'string' && t > now),
  );
  const hourly: HourlyForecast[] = [];
  for (let i = start; i < times.length && hourly.length < 4; i++) {
    const temp = data.hourly?.temperature_2m?.[i];
    const code = data.hourly?.weather_code?.[i];
    if (!isNumber(temp) || !isNumber(code)) continue;
    hourly.push({
      time: hhmm(times[i]),
      temperature: Math.round(temp),
      icon: describeWeatherCode(code).icon,
    });
  }

  const rain = first('precipitation_probability_max');
  const uv = first('uv_index_max');
  return {
    temperature: Math.round(temperature_2m),
    feelsLike: Math.round(isNumber(apparent_temperature) ? apparent_temperature : temperature_2m),
    humidity: Math.round(relative_humidity_2m),
    wind: Math.round(wind_speed_10m),
    high: Math.round(high),
    low: Math.round(low),
    ...describeWeatherCode(weather_code),
    rainChance: isNumber(rain) ? Math.round(rain) : 0,
    uvIndex: isNumber(uv) ? Math.round(uv) : 0,
    sunrise: hhmm(first('sunrise')),
    sunset: hhmm(first('sunset')),
    hourly,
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
