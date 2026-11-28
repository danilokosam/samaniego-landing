/**
 * Ubicación de Samaniego y destinos para "Cómo llegar".
 * Coordenadas: OpenStreetMap (Nominatim / Overpass), © colaboradores de OpenStreetMap.
 */
import type { Destination, GeoPoint } from '@/types';

export const SAMANIEGO: GeoPoint & { name: string; zoom: number } = {
  name: 'Samaniego, Nariño, Colombia',
  lat: 1.33895,
  lng: -77.59338,
  zoom: 15,
};

/** Destinos seleccionables en /mapa. El primero es el predeterminado. */
export const destinations: Destination[] = [
  { id: 'centro', name: 'Centro · Parque Sol Andino', lat: 1.33848, lng: -77.59301 },
  { id: 'parroquia', name: 'Parroquia San Nicolás de Bari', lat: 1.33803, lng: -77.59241 },
  { id: 'fundadores', name: 'Parque Los Fundadores', lat: 1.33649, lng: -77.59205 },
  { id: 'terminal', name: 'Terminal de Transporte', lat: 1.33578, lng: -77.59361 },
  { id: 'hospital', name: 'Hospital Lorencita Villegas de Santos', lat: 1.33627, lng: -77.59374 },
  { id: 'estadio', name: 'Estadio Municipal La Victoria', lat: 1.34149, lng: -77.58989 },
];
