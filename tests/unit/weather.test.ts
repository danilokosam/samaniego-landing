import { describe, expect, it, vi } from 'vitest';
import {
  describeWeatherCode,
  fetchWeather,
  parseWeather,
  uvLevel,
  weatherUrl,
} from '@lib/weather/open-meteo';

const point = { lat: 1.33895, lng: -77.59338 };

const sample = {
  current: {
    time: '2026-11-28T13:45',
    temperature_2m: 17.6,
    apparent_temperature: 16.2,
    relative_humidity_2m: 72,
    wind_speed_10m: 8.4,
    weather_code: 2,
  },
  daily: {
    temperature_2m_max: [21.2],
    temperature_2m_min: [11.6],
    precipitation_probability_max: [65],
    uv_index_max: [7.4],
    sunrise: ['2026-11-28T05:58'],
    sunset: ['2026-11-28T18:07'],
  },
  hourly: {
    time: [
      '2026-11-28T13:00',
      '2026-11-28T14:00',
      '2026-11-28T15:00',
      '2026-11-28T16:00',
      '2026-11-28T17:00',
      '2026-11-28T18:00',
    ],
    temperature_2m: [17.4, 18.1, 17.2, 16.0, 14.9, 13.8],
    weather_code: [2, 3, 61, 61, 3, 0],
  },
};

describe('weatherUrl', () => {
  it('pide el tiempo actual y máx/mín del día en hora de Colombia', () => {
    const url = new URL(weatherUrl(point));
    expect(url.origin + url.pathname).toBe('https://api.open-meteo.com/v1/forecast');
    expect(url.searchParams.get('latitude')).toBe('1.33895');
    expect(url.searchParams.get('longitude')).toBe('-77.59338');
    expect(url.searchParams.get('current')).toContain('temperature_2m');
    expect(url.searchParams.get('current')).toContain('weather_code');
    expect(url.searchParams.get('daily')).toContain('temperature_2m_max');
    expect(url.searchParams.get('timezone')).toBe('America/Bogota');
  });

  it('pide también sensación térmica, lluvia, UV, sol y las próximas horas', () => {
    const url = new URL(weatherUrl(point));
    expect(url.searchParams.get('current')).toContain('apparent_temperature');
    for (const field of ['precipitation_probability_max', 'uv_index_max', 'sunrise', 'sunset']) {
      expect(url.searchParams.get('daily')).toContain(field);
    }
    expect(url.searchParams.get('hourly')).toBe('temperature_2m,weather_code');
    expect(Number(url.searchParams.get('forecast_hours'))).toBeGreaterThanOrEqual(6);
  });
});

describe('parseWeather', () => {
  it('redondea y mapea la respuesta de Open-Meteo', () => {
    expect(parseWeather(sample)).toEqual({
      temperature: 18,
      feelsLike: 16,
      humidity: 72,
      wind: 8,
      high: 21,
      low: 12,
      condition: 'Parcialmente nublado',
      icon: 'cloud-sun',
      rainChance: 65,
      uvIndex: 7,
      sunrise: '05:58',
      sunset: '18:07',
      hourly: [
        { time: '14:00', temperature: 18, icon: 'cloud' },
        { time: '15:00', temperature: 17, icon: 'cloud-rain' },
        { time: '16:00', temperature: 16, icon: 'cloud-rain' },
        { time: '17:00', temperature: 15, icon: 'cloud' },
      ],
    });
  });

  it('falla con una respuesta incompleta', () => {
    expect(() => parseWeather({})).toThrow();
  });
});

describe('describeWeatherCode (WMO)', () => {
  it.each([
    [0, 'Despejado', 'sun'],
    [3, 'Nublado', 'cloud'],
    [45, 'Niebla', 'cloud-fog'],
    [53, 'Llovizna', 'cloud-drizzle'],
    [63, 'Lluvia', 'cloud-rain'],
    [95, 'Tormenta', 'cloud-lightning'],
  ] as const)('%i → %s', (code, label, icon) => {
    expect(describeWeatherCode(code)).toEqual({ condition: label, icon });
  });

  it('código desconocido → descripción genérica', () => {
    expect(describeWeatherCode(999)).toEqual({ condition: 'Variable', icon: 'cloud-sun' });
  });
});

describe('fetchWeather', () => {
  it('consulta Open-Meteo y devuelve el clima', async () => {
    const fetchFn = vi.fn(async () => new Response(JSON.stringify(sample), { status: 200 }));
    await expect(fetchWeather(point, fetchFn)).resolves.toMatchObject({ temperature: 18 });
    expect(fetchFn).toHaveBeenCalledWith(weatherUrl(point), expect.anything());
  });

  it('lanza error si la respuesta no es correcta', async () => {
    const fetchFn = vi.fn(async () => new Response('fail', { status: 500 }));
    await expect(fetchWeather(point, fetchFn)).rejects.toThrow();
  });
});

describe('uvLevel', () => {
  it.each([
    [1, 'Bajo'],
    [4, 'Moderado'],
    [7, 'Alto'],
    [9, 'Muy alto'],
    [12, 'Extremo'],
  ] as const)('UV %i → %s', (uv, label) => {
    expect(uvLevel(uv)).toBe(label);
  });
});
