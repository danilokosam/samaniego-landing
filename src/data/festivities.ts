/**
 * Fiestas y tradiciones más destacadas de Samaniego.
 * Información contrastada con las fuentes enlazadas en cada fiesta (consultadas en noviembre de 2026).
 * Las fechas exactas cambian cada año: confirmar la programación con la Alcaldía o la Gobernación de Nariño.
 *
 * Pendiente: fiestas patronales (no se encontró una fuente fiable; añadir cuando se confirme).
 */
import type { Festivity } from '@/types';

export const festivities: Festivity[] = [
  {
    slug: 'concurso-departamental-de-bandas',
    name: 'Concurso Departamental de Bandas Musicales',
    period: 'Cada año en agosto (a mediados de mes)',
    place: 'Casco urbano · Parque Sol Andino',
    icon: 'drum',
    summary:
      'La gran fiesta de Samaniego: bandas de todo Nariño compiten durante varios días y el pueblo se llena de música, danzas y visitantes.',
    description: [
      'El Concurso Departamental de Bandas Musicales fue creado por el Decreto 604 del 28 de junio de 1983 de la Gobernación de Nariño y desde entonces se celebra en Samaniego cada mes de agosto. Es uno de los encuentros musicales más importantes del sur de Colombia y ha convertido al municipio en referente de la música de bandas.',
      'Agrupaciones de distintos municipios compiten en categorías infantil, juvenil, básica y fiestera. En la edición de 2026 participaron 30 bandas, y las ganadoras representan al departamento en concursos nacionales.',
      'Además de la competencia, la programación incluye el desfile inaugural por las calles, el encuentro de danzas tradicionales, encuentros de tríos y las "Noches de Samaniego", con bandas invitadas y pólvora en el Parque Sol Andino.',
    ],
    highlights: [
      'Creado en 1983 por la Gobernación de Nariño',
      'Categorías infantil, juvenil, básica y fiestera',
      'Desfile inaugural y encuentro de danzas',
      'Noches de Samaniego con bandas invitadas y pólvora',
    ],
    sources: [
      {
        label: 'Radio Nacional: programación del concurso',
        href: 'https://radionacional.co/cultura/tradiciones/concurso-departamental-de-bandas-musicales-en-samaniego-programacion',
      },
      {
        label: 'Diario del Sur: XLII Concurso Departamental (2026)',
        href: 'https://www.diariodelsur.com.co/?p=619527',
      },
      {
        label: 'Cancillería: Casa Lúdica de Samaniego',
        href: 'https://www.cancilleria.gov.co/sala-de-prensa/noticias/la-cancilleria-realizo-entrega-de-instrumentos-de-cuerda-en-la-casa-ludica-de-samaniego-narino',
      },
    ],
  },
  {
    slug: 'carnaval-de-negros-y-blancos',
    name: 'Carnaval de Negros y Blancos',
    period: 'Primeros días de enero',
    place: 'Calles y parques del municipio',
    icon: 'party',
    summary:
      'Como en casi todo Nariño, Samaniego recibe el año con su propia versión del carnaval más emblemático del sur del país.',
    description: [
      'El Carnaval de Negros y Blancos es la gran fiesta de Nariño y fue declarado Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO en 2009. Su epicentro es Pasto, pero la mayoría de municipios del departamento, entre ellos Samaniego, lo celebran a su manera.',
      'La tradición combina el juego con pintura negra (cosmético) y polvos o talco blanco entre vecinos y visitantes, con comparsas, música y desfiles. Es una celebración de encuentro e igualdad que marca el inicio del año en la región.',
    ],
    highlights: [
      'Patrimonio Cultural Inmaterial de la Humanidad (UNESCO, 2009)',
      'Juego con pintura negra y talco blanco',
      'Comparsas, música y desfiles',
    ],
    sources: [
      {
        label: 'Wikipedia: Carnaval de Negros y Blancos',
        href: 'https://es.wikipedia.org/wiki/Carnaval_de_Negros_y_Blancos',
      },
      {
        label: 'Wikipedia: Samaniego (Nariño)',
        href: 'https://es.wikipedia.org/wiki/Samaniego_(Nari%C3%B1o)',
      },
    ],
  },
];
