/**
 * Controlador en cliente de la tarjeta de clima ([data-weather]).
 * Rellena [data-field="temperature|condition|high-low|humidity|wind|feels-like|rain|uv|sun"],
 * las próximas horas ([data-hour]) y muestra el icono
 * [data-weather-icon=…] correspondiente. Si falla, lo indica sin inventar datos.
 */
import { SAMANIEGO } from '@config/location';
import { fetchWeather as fetchOpenMeteo, uvLevel, type CurrentWeather } from './open-meteo';

export interface WeatherDeps {
  fetchWeather?: () => Promise<CurrentWeather>;
}

function setField(root: HTMLElement, name: string, value: string): HTMLElement | null {
  const element = root.querySelector<HTMLElement>(`[data-field="${name}"]`);
  if (element) element.textContent = value;
  return element;
}

export async function initWeather(root: HTMLElement, deps: WeatherDeps = {}): Promise<void> {
  const load = deps.fetchWeather ?? (() => fetchOpenMeteo(SAMANIEGO));

  let weather: CurrentWeather;
  try {
    weather = await load();
  } catch (error) {
    setField(root, 'condition', 'Clima no disponible por ahora.');
    root.dataset.state = 'error';
    console.warn('[clima] Open-Meteo no disponible.', error);
    return;
  }

  setField(root, 'temperature', String(weather.temperature));
  setField(root, 'condition', weather.condition);
  setField(root, 'humidity', `${weather.humidity}%`);
  setField(root, 'wind', `${weather.wind} km/h`);
  setField(root, 'high-low', `${weather.high}° / ${weather.low}°`)?.setAttribute(
    'aria-label',
    `Máxima ${weather.high} grados, mínima ${weather.low} grados`,
  );

  setField(root, 'feels-like', `${weather.feelsLike}°`);
  setField(root, 'rain', `${weather.rainChance}%`);
  setField(root, 'uv', `${weather.uvIndex} · ${uvLevel(weather.uvIndex)}`);
  setField(root, 'sun', `${weather.sunrise} · ${weather.sunset}`);

  for (const icon of root.querySelectorAll<HTMLElement>('[data-weather-icon]')) {
    icon.hidden = icon.dataset.weatherIcon !== weather.icon;
  }

  const slots = Array.from(root.querySelectorAll<HTMLElement>('[data-hour]'));
  slots.forEach((slot, index) => {
    const hour = weather.hourly[index];
    slot.hidden = !hour;
    if (!hour) return;
    const time = slot.querySelector('[data-hour-time]');
    const temp = slot.querySelector('[data-hour-temp]');
    if (time) time.textContent = hour.time;
    if (temp) temp.textContent = `${hour.temperature}°`;
    for (const icon of slot.querySelectorAll<HTMLElement>('[data-hour-icon]')) {
      icon.hidden = icon.dataset.hourIcon !== hour.icon;
    }
  });

  root.dataset.state = 'ready';
}
