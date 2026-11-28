/**
 * Variables de entorno públicas (se incrustan en el HTML/JS del cliente).
 * Ver .env.example.
 */

/**
 * Clave de Google Maps Platform (opcional). Restríngela por referrer HTTP en Google Cloud.
 * Con clave: Maps Embed API oficial + Places API (experiencias por reseñas).
 * Sin clave: embed público de Google Maps y lugares de respaldo.
 */
export const GOOGLE_MAPS_API_KEY: string | undefined =
  import.meta.env.PUBLIC_GOOGLE_MAPS_API_KEY || undefined;
