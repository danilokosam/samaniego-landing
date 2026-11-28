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
    body: [
      'Las presentaciones comenzaron el viernes en la tarde con un desfile por las calles del centro, en el que cada agrupación interpretó piezas tradicionales de la región andina. El sábado y el domingo se realizaron los conciertos en tarima, con la plaza llena desde temprano.',
      'Los organizadores agradecieron a las familias anfitrionas, a los comerciantes y a los voluntarios que apoyaron la logística. También anunciaron que el próximo año el encuentro incluirá talleres abiertos para niños que quieran iniciarse en la música.',
    ],
    category: 'Cultura',
    date: '2026-11-27',
    sample: true,
  },
  {
    slug: 'arranca-mantenimiento-de-la-via-de-acceso-al-casco-urbano',
    title: 'Arranca el mantenimiento de la vía de acceso al casco urbano',
    description:
      'Los trabajos incluyen limpieza de cunetas, parcheo y señalización. Se recomienda a los conductores atender las indicaciones del personal en los tramos con paso restringido.',
    body: [
      'Las labores se realizarán por tramos para no cerrar la vía por completo. En los puntos de intervención habrá paso a un solo carril, regulado por personal con señales manuales, especialmente en las horas de mayor tráfico de la mañana y la tarde.',
      'Se recomienda a quienes viajan en moto o bicicleta reducir la velocidad cerca de las zonas de obra y a los transportadores planear sus recorridos con algo más de tiempo mientras duren los trabajos.',
    ],
    category: 'Obras',
    date: '2026-11-25',
    sample: true,
  },
  {
    slug: 'mercado-campesino-amplia-su-horario-los-domingos',
    title: 'El mercado campesino amplía su horario los domingos',
    description:
      'Productores de las veredas ofrecerán frutas, verduras, café y lácteos desde muy temprano. La iniciativa busca acercar el campo al consumidor y fortalecer la economía local.',
    body: [
      'El nuevo horario busca que las familias que vienen de las veredas puedan vender sus productos sin afanes y que los compradores encuentren mayor variedad durante toda la mañana. Los puestos se ubicarán en el mismo lugar de siempre.',
      'Los productores invitan a la comunidad a llevar sus propias bolsas y canastos para reducir el uso de plástico, y recuerdan que comprar directamente al campesino ayuda a que el dinero se quede en el municipio.',
    ],
    category: 'Agro',
    date: '2026-11-23',
    sample: true,
  },
  {
    slug: 'jornada-de-salud-gratuita-en-el-centro-del-pueblo',
    title: 'Jornada de salud gratuita en el centro del pueblo',
    description:
      'Habrá consultas de medicina general, toma de tensión, vacunación y orientación nutricional. Los asistentes deben llevar su documento de identidad y, si lo tienen, el carné de vacunas.',
    body: [
      'La atención será por orden de llegada y se dará prioridad a adultos mayores, mujeres gestantes y personas con discapacidad. Habrá un espacio especial para niños con controles de crecimiento y desarrollo.',
      'El equipo de salud recomienda llegar temprano, llevar la lista de medicamentos que se toman actualmente y, en caso de tener exámenes recientes, presentarlos durante la consulta para una mejor orientación.',
    ],
    category: 'Salud',
    date: '2026-11-21',
    sample: true,
  },
  {
    slug: 'torneo-interveredal-de-futbol-llega-a-la-final',
    title: 'El torneo interveredal de fútbol llega a su gran final',
    description:
      'Después de ocho semanas de partidos, dos equipos se disputarán el título en el estadio municipal. La entrada es libre y habrá actividades para niños antes del encuentro.',
    body: [
      'Los dos finalistas llegaron invictos a esta instancia después de superar las semifinales en partidos muy disputados. Se espera una gran asistencia de público, por lo que se recomienda llegar con anticipación al estadio.',
      'Al finalizar el encuentro se entregarán los premios al equipo campeón, al subcampeón, al goleador del torneo y a la valla menos vencida. También habrá un reconocimiento especial al juego limpio.',
    ],
    category: 'Deportes',
    date: '2026-11-19',
    sample: true,
  },
  {
    slug: 'biblioteca-municipal-abre-club-de-lectura-juvenil',
    title: 'La biblioteca municipal abre un club de lectura juvenil',
    description:
      'Los encuentros serán cada sábado por la mañana e incluyen lectura en voz alta, escritura creativa y préstamo de libros. Las inscripciones están abiertas en la propia biblioteca.',
    body: [
      'El club está pensado para jóvenes de 12 a 17 años y cada mes trabajará una obra diferente, alternando autores colombianos y de otros países. Las sesiones terminarán con actividades de escritura y dibujo.',
      'La biblioteca también recuerda que el préstamo de libros es gratuito y que cuenta con computadores con acceso a internet para tareas escolares en los horarios de atención al público.',
    ],
    category: 'Educación',
    date: '2026-11-17',
    sample: true,
  },
  {
    slug: 'siembra-de-arboles-nativos-en-la-microcuenca',
    title: 'Vecinos siembran árboles nativos en la microcuenca',
    description:
      'Voluntarios, estudiantes y juntas de acción comunal plantaron especies nativas para proteger las fuentes de agua. La meta es continuar con nuevas jornadas cada mes.',
    body: [
      'Las especies sembradas fueron seleccionadas por su capacidad para proteger el suelo y conservar el agua. Cada grupo de voluntarios adoptó un sector para hacer seguimiento al crecimiento de los árboles durante los próximos meses.',
      'Quienes quieran sumarse a las próximas jornadas pueden acercarse a su junta de acción comunal. Se recomienda llevar guantes, botas y agua, y seguir las indicaciones de los guías para no afectar la vegetación existente.',
    ],
    category: 'Medio ambiente',
    date: '2026-11-14',
    sample: true,
  },
  {
    slug: 'juntas-de-accion-comunal-presentan-sus-proyectos',
    title: 'Las juntas de acción comunal presentan sus proyectos del año',
    description:
      'En una asamblea abierta, representantes de barrios y veredas compartieron avances en vías, salones comunales y actividades culturales, y recogieron propuestas de la comunidad.',
    body: [
      'Durante la jornada cada junta tuvo un espacio para presentar sus logros y las necesidades más urgentes de su sector. Entre los temas más mencionados estuvieron el mantenimiento de caminos veredales y la mejora de espacios deportivos.',
      'Las propuestas recogidas se organizarán en un documento que servirá como guía para la gestión del próximo año. Los asistentes valoraron el espacio de diálogo y pidieron repetirlo con mayor frecuencia.',
    ],
    category: 'Comunidad',
    date: '2026-11-12',
    sample: true,
  },
  {
    slug: 'escuela-de-musica-abre-inscripciones-para-ninos',
    title: 'La escuela de música abre inscripciones para niños y jóvenes',
    description:
      'Hay cupos en vientos, percusión y cuerdas. Las clases son gratuitas y no se necesita experiencia previa; la escuela presta los instrumentos a quienes no tengan uno propio.',
    body: [
      'Las clases se dictarán en jornada contraria a la escolar para no interferir con los estudios. Los estudiantes avanzados podrán integrarse a la banda del municipio y participar en presentaciones y encuentros regionales.',
      'Para inscribirse se necesita el documento del menor y la autorización de un acudiente. Los cupos se asignarán por orden de inscripción hasta completar la capacidad de cada grupo.',
    ],
    category: 'Cultura',
    date: '2026-11-09',
    sample: true,
  },
  {
    slug: 'productores-de-cafe-reciben-capacitacion-en-poscosecha',
    title: 'Productores de café reciben capacitación en poscosecha',
    description:
      'El taller abordó el beneficio, el secado y el almacenamiento del grano para mejorar su calidad y su precio de venta. Participaron caficultores de varias veredas.',
    body: [
      'Durante el taller los caficultores practicaron el control de la fermentación y aprendieron a medir la humedad del grano antes de almacenarlo. También conocieron buenas prácticas para el manejo de las aguas del beneficio.',
      'Los participantes coincidieron en que mejorar la calidad del café abre la puerta a mejores precios y a nuevos compradores. Se prevé realizar visitas de seguimiento a las fincas en las próximas semanas.',
    ],
    category: 'Agro',
    date: '2026-11-06',
    sample: true,
  },
  {
    slug: 'nuevo-alumbrado-en-calles-del-centro',
    title: 'Calles del centro estrenan alumbrado más eficiente',
    description:
      'Se reemplazaron luminarias antiguas por tecnología LED, que ilumina mejor y consume menos energía. La comunidad podrá reportar fallas a través de la línea de atención municipal.',
    body: [
      'Con el cambio, las calles del centro cuentan con una iluminación más uniforme que mejora la visibilidad para peatones y conductores durante la noche. Las luminarias retiradas serán dispuestas de manera responsable.',
      'La comunidad puede reportar luminarias apagadas o con fallas indicando la dirección aproximada, para que el equipo de mantenimiento programe la reparación lo antes posible.',
    ],
    category: 'Obras',
    date: '2026-11-03',
    sample: true,
  },
  {
    slug: 'feria-escolar-de-ciencia-y-emprendimiento',
    title: 'Estudiantes muestran sus proyectos en la feria escolar de ciencia',
    description:
      'Colegios del municipio presentaron prototipos, huertas escolares y emprendimientos. Los mejores proyectos representarán al pueblo en la muestra departamental.',
    body: [
      'Los proyectos abarcaron temas como el aprovechamiento de residuos, el cuidado del agua, la producción de abonos orgánicos y pequeños negocios familiares. Los visitantes pudieron conversar con los estudiantes sobre cada propuesta.',
      'Los docentes destacaron la creatividad de los participantes y el trabajo en equipo. Los proyectos seleccionados recibirán acompañamiento para preparar su presentación en la muestra departamental.',
    ],
    category: 'Educación',
    date: '2026-10-30',
    sample: true,
  },
  {
    slug: 'caminata-ecologica-por-los-senderos-del-municipio',
    title: 'Caminata ecológica por los senderos del municipio',
    description:
      'La salida recorrerá miradores y zonas de bosque con guías locales. Se recomienda llevar ropa abrigada, agua y protector solar, y no dejar residuos en el camino.',
    body: [
      'El recorrido tendrá una dificultad moderada y una duración aproximada de cuatro horas, con paradas para descansar, observar aves y conocer las plantas nativas de la zona de la mano de los guías.',
      'La salida será desde el parque principal en la mañana. Por seguridad, los menores de edad deben ir acompañados de un adulto y todos los participantes deben inscribirse previamente.',
    ],
    category: 'Medio ambiente',
    date: '2026-10-26',
    sample: true,
  },
  {
    slug: 'campeonato-de-microfutbol-femenino',
    title: 'Comienza el campeonato de microfútbol femenino',
    description:
      'Doce equipos se inscribieron en la primera edición del torneo, que se jugará los fines de semana en el polideportivo. La organización invita a acompañar a las jugadoras.',
    body: [
      'Los equipos están conformados por jugadoras de distintos barrios y veredas, con edades que van desde los 15 años en adelante. Cada fecha tendrá tres partidos y la final se jugará a finales del próximo mes.',
      'Las organizadoras resaltan que el torneo busca promover el deporte y la integración entre mujeres del municipio, e invitan a las familias a acompañar los encuentros y apoyar a sus equipos.',
    ],
    category: 'Deportes',
    date: '2026-10-22',
    sample: true,
  },
  {
    slug: 'brigada-de-vacunacion-para-mascotas',
    title: 'Brigada de vacunación y esterilización para mascotas',
    description:
      'Perros y gatos podrán recibir vacuna antirrábica gratuita. Para la esterilización se requiere inscripción previa y seguir las indicaciones de ayuno del equipo veterinario.',
    body: [
      'Para la vacunación no se requiere inscripción, pero los perros deben llegar con correa y los gatos en guacal o caja transportadora para su seguridad y la de los demás animales.',
      'El equipo veterinario recuerda que la esterilización ayuda a controlar la población de animales en la calle y previene enfermedades. Tras el procedimiento se entregarán recomendaciones de cuidado en casa.',
    ],
    category: 'Salud',
    date: '2026-10-18',
    sample: true,
  },
  {
    slug: 'encuentro-de-danzas-tradicionales',
    title: 'El encuentro de danzas tradicionales llena la plaza',
    description:
      'Grupos de danza de colegios y veredas presentaron coreografías inspiradas en las tradiciones andinas. El público acompañó la jornada hasta el anochecer.',
    body: [
      'Las presentaciones incluyeron vestuarios elaborados por las mismas familias y músicos en vivo que acompañaron cada coreografía. Los grupos más pequeños recibieron un aplauso especial del público.',
      'Los organizadores destacaron que este tipo de encuentros ayuda a que las nuevas generaciones conozcan y valoren las tradiciones del pueblo. Ya se piensa en una próxima edición con invitados de otros municipios.',
    ],
    category: 'Cultura',
    date: '2026-10-14',
    sample: true,
  },
  {
    slug: 'mejoras-en-el-acueducto-de-dos-veredas',
    title: 'Avanzan las mejoras en el acueducto de dos veredas',
    description:
      'La obra contempla cambio de tubería y un nuevo tanque de almacenamiento para garantizar el suministro de agua durante la temporada seca. Se prevén cortes programados y avisados.',
    body: [
      'La obra permitirá reducir las pérdidas de agua que se presentaban por tuberías antiguas y aumentar la capacidad de almacenamiento para los meses con menos lluvias.',
      'Los cortes del servicio necesarios para los trabajos se anunciarán con anticipación a través de las juntas de acción comunal. Se recomienda almacenar agua de forma segura durante esos días.',
    ],
    category: 'Obras',
    date: '2026-10-09',
    sample: true,
  },
  {
    slug: 'minga-comunitaria-para-recuperar-el-parque',
    title: 'Minga comunitaria para recuperar el parque',
    description:
      'Vecinos de todas las edades pintaron bancas, limpiaron zonas verdes y sembraron flores. La jornada terminó con un almuerzo compartido preparado por la comunidad.',
    body: [
      'La jornada comenzó temprano con la limpieza de las zonas verdes y continuó con la pintura de bancas y barandas. Los niños participaron sembrando flores en los jardines del parque.',
      'Los vecinos se comprometieron a cuidar el espacio recuperado y a organizar nuevas mingas cada cierto tiempo. La experiencia demostró que con trabajo colectivo se pueden lograr grandes cambios.',
    ],
    category: 'Comunidad',
    date: '2026-10-04',
    sample: true,
  },
  {
    slug: 'taller-de-huertas-caseras',
    title: 'Taller gratuito para crear huertas caseras',
    description:
      'Las familias aprenderán a cultivar hortalizas y plantas aromáticas en espacios pequeños, a preparar abono orgánico y a aprovechar el agua lluvia. Se entregarán semillas a los asistentes.',
    body: [
      'El taller combinará una parte teórica corta con práctica directa en una huerta demostrativa. Los asistentes aprenderán a escoger qué sembrar según el espacio y la época del año.',
      'Al terminar, cada familia recibirá semillas y una guía sencilla para empezar su huerta en casa. Se programarán visitas para resolver dudas durante las primeras semanas de cultivo.',
    ],
    category: 'Agro',
    date: '2026-09-28',
    sample: true,
  },
  {
    slug: 'clases-de-sistemas-para-adultos-mayores',
    title: 'Clases de sistemas para adultos mayores',
    description:
      'El curso enseña a usar el celular y el computador para comunicarse con la familia, hacer trámites en línea y protegerse de estafas. Los cupos son limitados.',
    body: [
      'Las clases se dictarán en grupos pequeños para que cada participante reciba atención personalizada. No se necesitan conocimientos previos y se puede asistir con el propio celular.',
      'Entre los temas del curso están las videollamadas, el uso de aplicaciones de mensajería, la consulta de citas médicas en línea y cómo reconocer mensajes fraudulentos.',
    ],
    category: 'Educación',
    date: '2026-09-21',
    sample: true,
  },
];
