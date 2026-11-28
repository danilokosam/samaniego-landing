import { describe, expect, it, vi } from 'vitest';
import {
  describeWeatherCode,
  fetchWeather,
  parseWeather,
  weatherUrl,
} from '@lib/weather/open-meteo';

const point = { lat: 1.33895, lng: -77.59338 };

const sample = {
  current: { temperature_2m: 17.6, relative_humidity_2m: 72, wind_speed_10m: 8.4, weather_code: 2 },
  daily: { temperature_2m_max: [21.2], temperature_2m_min: [11.6] },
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
});

describe('parseWeather', () => {
  it('redondea y mapea la respuesta de Open-Meteo', () => {
    expect(parseWeather(sample)).toEqual({
      temperature: 18,
      humidity: 72,
      wind: 8,
      high: 21,
      low: 12,
      condition: 'Parcialmente nublado',
      icon: 'cloud-sun',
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
