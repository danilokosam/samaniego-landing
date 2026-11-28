/**
 * Noticias de Samaniego.
 *
 * ⚠️ CONTENIDO DE EJEMPLO: noticias genéricas para maquetar. No describen hechos reales.
 * Más adelante este array se sustituirá por una base de datos / CMS; los componentes no cambian
 * mientras se respete el tipo `NewsItem` (src/types).
 *
 * El orden aquí no importa: la página las ordena por fecha (src/lib/news.ts → getSortedNews).
 */
import type { NewsItem } from '@/types';

export const news: NewsItem[] = [
  {
    slug: 'festival-de-bandas-reune-agrupaciones-del-departamento',
    title: 'El festival de bandas reúne agrupaciones de todo el departamento',
    description:
      'Durante tres días, bandas musicales de distintos municipios llenaron de música el parque principal. La organización destacó la participación de jóvenes intérpretes y el apoyo de las familias.',
    category: 'Cultura',
    date: '2026-11-27',
  },
  {
    slug: 'arranca-mantenimiento-de-la-via-de-acceso-al-casco-urbano',
    title: 'Arranca el mantenimiento de la vía de acceso al casco urbano',
    description:
      'Los trabajos incluyen limpieza de cunetas, parcheo y señalización. Se recomienda a los conductores atender las indicaciones del personal en los tramos con paso restringido.',
    category: 'Obras',
    date: '2026-11-25',
  },
  {
    slug: 'mercado-campesino-amplia-su-horario-los-domingos',
    title: 'El mercado campesino amplía su horario los domingos',
    description:
      'Productores de las veredas ofrecerán frutas, verduras, café y lácteos desde muy temprano. La iniciativa busca acercar el campo al consumidor y fortalecer la economía local.',
    category: 'Agro',
    date: '2026-11-23',
  },
  {
    slug: 'jornada-de-salud-gratuita-en-el-centro-del-pueblo',
    title: 'Jornada de salud gratuita en el centro del pueblo',
    description:
      'Habrá consultas de medicina general, toma de tensión, vacunación y orientación nutricional. Los asistentes deben llevar su documento de identidad y, si lo tienen, el carné de vacunas.',
    category: 'Salud',
    date: '2026-11-21',
  },
  {
    slug: 'torneo-interveredal-de-futbol-llega-a-la-final',
    title: 'El torneo interveredal de fútbol llega a su gran final',
    description:
      'Después de ocho semanas de partidos, dos equipos se disputarán el título en el estadio municipal. La entrada es libre y habrá actividades para niños antes del encuentro.',
    category: 'Deportes',
    date: '2026-11-19',
  },
  {
    slug: 'biblioteca-municipal-abre-club-de-lectura-juvenil',
    title: 'La biblioteca municipal abre un club de lectura juvenil',
    description:
      'Los encuentros serán cada sábado por la mañana e incluyen lectura en voz alta, escritura creativa y préstamo de libros. Las inscripciones están abiertas en la propia biblioteca.',
    category: 'Educación',
    date: '2026-11-17',
  },
  {
    slug: 'siembra-de-arboles-nativos-en-la-microcuenca',
    title: 'Vecinos siembran árboles nativos en la microcuenca',
    description:
      'Voluntarios, estudiantes y juntas de acción comunal plantaron especies nativas para proteger las fuentes de agua. La meta es continuar con nuevas jornadas cada mes.',
    category: 'Medio ambiente',
    date: '2026-11-14',
  },
  {
    slug: 'juntas-de-accion-comunal-presentan-sus-proyectos',
    title: 'Las juntas de acción comunal presentan sus proyectos del año',
    description:
      'En una asamblea abierta, representantes de barrios y veredas compartieron avances en vías, salones comunales y actividades culturales, y recogieron propuestas de la comunidad.',
    category: 'Comunidad',
    date: '2026-11-12',
  },
  {
    slug: 'escuela-de-musica-abre-inscripciones-para-ninos',
    title: 'La escuela de música abre inscripciones para niños y jóvenes',
    description:
      'Hay cupos en vientos, percusión y cuerdas. Las clases son gratuitas y no se necesita experiencia previa; la escuela presta los instrumentos a quienes no tengan uno propio.',
    category: 'Cultura',
    date: '2026-11-09',
  },
  {
    slug: 'productores-de-cafe-reciben-capacitacion-en-poscosecha',
    title: 'Productores de café reciben capacitación en poscosecha',
    description:
      'El taller abordó el beneficio, el secado y el almacenamiento del grano para mejorar su calidad y su precio de venta. Participaron caficultores de varias veredas.',
    category: 'Agro',
    date: '2026-11-06',
  },
  {
    slug: 'nuevo-alumbrado-en-calles-del-centro',
    title: 'Calles del centro estrenan alumbrado más eficiente',
    description:
      'Se reemplazaron luminarias antiguas por tecnología LED, que ilumina mejor y consume menos energía. La comunidad podrá reportar fallas a través de la línea de atención municipal.',
    category: 'Obras',
    date: '2026-11-03',
  },
  {
    slug: 'feria-escolar-de-ciencia-y-emprendimiento',
    title: 'Estudiantes muestran sus proyectos en la feria escolar de ciencia',
    description:
      'Colegios del municipio presentaron prototipos, huertas escolares y emprendimientos. Los mejores proyectos representarán al pueblo en la muestra departamental.',
    category: 'Educación',
    date: '2026-10-30',
  },
  {
    slug: 'caminata-ecologica-por-los-senderos-del-municipio',
    title: 'Caminata ecológica por los senderos del municipio',
    description:
      'La salida recorrerá miradores y zonas de bosque con guías locales. Se recomienda llevar ropa abrigada, agua y protector solar, y no dejar residuos en el camino.',
    category: 'Medio ambiente',
    date: '2026-10-26',
  },
  {
    slug: 'campeonato-de-microfutbol-femenino',
    title: 'Comienza el campeonato de microfútbol femenino',
    description:
      'Doce equipos se inscribieron en la primera edición del torneo, que se jugará los fines de semana en el polideportivo. La organización invita a acompañar a las jugadoras.',
    category: 'Deportes',
    date: '2026-10-22',
  },
  {
    slug: 'brigada-de-vacunacion-para-mascotas',
    title: 'Brigada de vacunación y esterilización para mascotas',
    description:
      'Perros y gatos podrán recibir vacuna antirrábica gratuita. Para la esterilización se requiere inscripción previa y seguir las indicaciones de ayuno del equipo veterinario.',
    category: 'Salud',
    date: '2026-10-18',
  },
  {
    slug: 'encuentro-de-danzas-tradicionales',
    title: 'El encuentro de danzas tradicionales llena la plaza',
    description:
      'Grupos de danza de colegios y veredas presentaron coreografías inspiradas en las tradiciones andinas. El público acompañó la jornada hasta el anochecer.',
    category: 'Cultura',
    date: '2026-10-14',
  },
  {
    slug: 'mejoras-en-el-acueducto-de-dos-veredas',
    title: 'Avanzan las mejoras en el acueducto de dos veredas',
    description:
      'La obra contempla cambio de tubería y un nuevo tanque de almacenamiento para garantizar el suministro de agua durante la temporada seca. Se prevén cortes programados y avisados.',
    category: 'Obras',
    date: '2026-10-09',
  },
  {
    slug: 'minga-comunitaria-para-recuperar-el-parque',
    title: 'Minga comunitaria para recuperar el parque',
    description:
      'Vecinos de todas las edades pintaron bancas, limpiaron zonas verdes y sembraron flores. La jornada terminó con un almuerzo compartido preparado por la comunidad.',
    category: 'Comunidad',
    date: '2026-10-04',
  },
  {
    slug: 'taller-de-huertas-caseras',
    title: 'Taller gratuito para crear huertas caseras',
    description:
      'Las familias aprenderán a cultivar hortalizas y plantas aromáticas en espacios pequeños, a preparar abono orgánico y a aprovechar el agua lluvia. Se entregarán semillas a los asistentes.',
    category: 'Agro',
    date: '2026-09-28',
  },
  {
    slug: 'clases-de-sistemas-para-adultos-mayores',
    title: 'Clases de sistemas para adultos mayores',
    description:
      'El curso enseña a usar el celular y el computador para comunicarse con la familia, hacer trámites en línea y protegerse de estafas. Los cupos son limitados.',
    category: 'Educación',
    date: '2026-09-21',
  },
];
