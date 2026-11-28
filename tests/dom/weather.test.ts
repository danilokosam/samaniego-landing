import { describe, expect, it } from 'vitest';
import { within, waitFor } from '@testing-library/dom';
import Home from '@/pages/index.astro';
import PhotoCredit from '@components/ui/PhotoCredit.astro';
import { initWeather } from '@lib/weather/weather-card';
import { mountAstro, renderAstro } from '../utils/render';

const weather = {
  temperature: 18,
  feelsLike: 16,
  humidity: 72,
  wind: 8,
  high: 21,
  low: 12,
  condition: 'Lluvia',
  icon: 'cloud-rain' as const,
  rainChance: 65,
  uvIndex: 7,
  sunrise: '05:58',
  sunset: '18:07',
  hourly: [
    { time: '14:00', temperature: 18, icon: 'cloud' as const },
    { time: '15:00', temperature: 17, icon: 'cloud-rain' as const },
    { time: '16:00', temperature: 16, icon: 'cloud-rain' as const },
    { time: '17:00', temperature: 15, icon: 'cloud' as const },
  ],
};

const card = (screen: { getByRole: (...args: any[]) => HTMLElement }) =>
  within(screen.getByRole('region', { name: 'Clima ahora' }));

describe('Tarjeta de clima', () => {
  it('no muestra datos inventados antes de cargar y cita la fuente', async () => {
    const { screen } = await renderAstro(Home);
    const c = card(screen);
    expect(c.getByRole('status')).toHaveTextContent(/cargando/i);
    for (const label of [
      'Humedad',
      'Viento',
      'Sensación térmica',
      'Prob. de lluvia',
      'Índice UV',
      'Amanecer · atardecer',
    ]) {
      expect(c.getByText(label)).toBeInTheDocument();
    }
    expect(c.getByText('Próximas horas')).toBeInTheDocument();
    expect(c.queryByText('18')).not.toBeInTheDocument();
    expect(c.getByRole('link', { name: /open-meteo/i })).toHaveAttribute(
      'href',
      'https://open-meteo.com/',
    );
  });

  it('en cliente muestra el clima real de Samaniego', async () => {
    const { document, screen } = await mountAstro(Home);
    await initWeather(document.querySelector<HTMLElement>('[data-weather]')!, {
      fetchWeather: async () => weather,
    });
    const c = card(screen);
    await waitFor(() => expect(c.getByText('18')).toBeInTheDocument(), {
      container: document.body,
    });
    expect(c.getByRole('status')).toHaveTextContent('Lluvia');
    expect(c.getByText('72%')).toBeInTheDocument();
    expect(c.getByText('8 km/h')).toBeInTheDocument();
    expect(c.getByLabelText('Máxima 21 grados, mínima 12 grados')).toBeInTheDocument();
    expect(document.querySelector('[data-field="feels-like"]')).toHaveTextContent('16°');
    expect(c.getByText('65%')).toBeInTheDocument();
    expect(c.getByText('7 · Alto')).toBeInTheDocument();
    expect(c.getByText('05:58 · 18:07')).toBeInTheDocument();
    const hours = Array.from(document.querySelectorAll<HTMLElement>('[data-hour]'));
    expect(hours.map((h) => h.querySelector('[data-hour-time]')!.textContent)).toEqual([
      '14:00',
      '15:00',
      '16:00',
      '17:00',
    ]);
    expect(hours[1]!.querySelector('[data-hour-temp]')!.textContent).toBe('17°');
    const visibleIcon = (h: HTMLElement) =>
      Array.from(h.querySelectorAll<HTMLElement>('[data-hour-icon]'))
        .filter((i) => !i.hidden)
        .map((i) => i.dataset.hourIcon);
    expect(visibleIcon(hours[1]!)).toEqual(['cloud-rain']);
    const icons = Array.from(document.querySelectorAll<HTMLElement>('[data-weather-icon]'));
    expect(icons.filter((i) => !i.hidden).map((i) => i.dataset.weatherIcon)).toEqual([
      'cloud-rain',
    ]);
  });

  it('si Open-Meteo falla, lo indica sin inventar datos', async () => {
    const { document, screen } = await mountAstro(Home);
    await initWeather(document.querySelector<HTMLElement>('[data-weather]')!, {
      fetchWeather: async () => {
        throw new Error('offline');
      },
    });
    expect(card(screen).getByRole('status')).toHaveTextContent(/no disponible/i);
  });
});

describe('PhotoCredit', () => {
  it('atribuye la foto con autor, licencia y enlace', async () => {
    const { screen } = await renderAstro(PhotoCredit, {
      props: { author: 'Ana Pérez', license: 'CC BY 4.0', url: 'https://example.com/foto' },
    });
    expect(screen.getByText(/foto: ana pérez · cc by 4\.0/i)).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://example.com/foto');
  });
});
