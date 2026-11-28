/**
 * Registro de iconos (Lucide, outline).
 * Permite referenciar iconos por nombre desde `src/data` (tipado con `IconName`)
 * y mantiene un set coherente: añade aquí cualquier icono nuevo antes de usarlo.
 *
 * Catálogo: https://lucide.dev/icons
 */
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Bookmark,
  Calendar,
  Camera,
  ChevronRight,
  CloudSun,
  Compass,
  Heart,
  House,
  Map,
  MapPin,
  Menu,
  Mountain,
  Plane,
  Search,
  Sparkles,
  Star,
  Sun,
  UtensilsCrossed,
  Wind,
  Droplets,
  X,
} from '@lucide/astro';

export const icons = {
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  bed: BedDouble,
  bookmark: Bookmark,
  calendar: Calendar,
  camera: Camera,
  'chevron-right': ChevronRight,
  'cloud-sun': CloudSun,
  compass: Compass,
  droplets: Droplets,
  heart: Heart,
  home: House,
  map: Map,
  'map-pin': MapPin,
  menu: Menu,
  mountain: Mountain,
  plane: Plane,
  search: Search,
  sparkles: Sparkles,
  star: Star,
  sun: Sun,
  utensils: UtensilsCrossed,
  wind: Wind,
  close: X,
} as const;

export type IconName = keyof typeof icons;
