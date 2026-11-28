/**
 * Fotos de las noticias (una por noticia, relacionada con el tema).
 *
 * Imágenes ilustrativas con licencias que permiten uso comercial (CC BY, CC BY-SA, CC0 o dominio público),
 * obtenidas vía Openverse. El crédito se muestra en la card y en el artículo.
 * ⚠️ No son fotos de Samaniego: sustituirlas por fotos propias de cada noticia cuando existan.
 */
import type { NewsImage } from '@/types';
import img0 from '@assets/images/noticias/arranca-mantenimiento-de-la-via-de-acceso-al-casco-urbano.jpg';
import img1 from '@assets/images/noticias/biblioteca-municipal-abre-club-de-lectura-juvenil.jpg';
import img2 from '@assets/images/noticias/brigada-de-vacunacion-para-mascotas.jpg';
import img3 from '@assets/images/noticias/caminata-ecologica-por-los-senderos-del-municipio.jpg';
import img4 from '@assets/images/noticias/campeonato-de-microfutbol-femenino.jpg';
import img5 from '@assets/images/noticias/clases-de-sistemas-para-adultos-mayores.jpg';
import img6 from '@assets/images/noticias/encuentro-de-danzas-tradicionales.jpg';
import img7 from '@assets/images/noticias/escuela-de-musica-abre-inscripciones-para-ninos.jpg';
import img8 from '@assets/images/noticias/feria-escolar-de-ciencia-y-emprendimiento.jpg';
import img9 from '@assets/images/noticias/festival-de-bandas-reune-agrupaciones-del-departamento.jpg';
import img10 from '@assets/images/noticias/jornada-de-salud-gratuita-en-el-centro-del-pueblo.jpg';
import img11 from '@assets/images/noticias/juntas-de-accion-comunal-presentan-sus-proyectos.jpg';
import img12 from '@assets/images/noticias/mejoras-en-el-acueducto-de-dos-veredas.jpg';
import img13 from '@assets/images/noticias/mercado-campesino-amplia-su-horario-los-domingos.jpg';
import img14 from '@assets/images/noticias/minga-comunitaria-para-recuperar-el-parque.jpg';
import img15 from '@assets/images/noticias/nuevo-alumbrado-en-calles-del-centro.jpg';
import img16 from '@assets/images/noticias/productores-de-cafe-reciben-capacitacion-en-poscosecha.jpg';
import img17 from '@assets/images/noticias/siembra-de-arboles-nativos-en-la-microcuenca.jpg';
import img18 from '@assets/images/noticias/taller-de-huertas-caseras.jpg';
import img19 from '@assets/images/noticias/torneo-interveredal-de-futbol-llega-a-la-final.jpg';

export const newsImages: Record<string, NewsImage> = {
  'arranca-mantenimiento-de-la-via-de-acceso-al-casco-urbano': {
    src: img0,
    alt: 'Trabajadores extendiendo asfalto en una vía',
    credit: {
      author: 'Grand Canyon NPS',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/50693818@N08/7290321718',
    },
  },
  'biblioteca-municipal-abre-club-de-lectura-juvenil': {
    src: img1,
    alt: 'Joven leyendo en el suelo entre estanterías de una biblioteca',
    credit: {
      author: 'Garrett Gill',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/45952082@N03/5811716939',
    },
  },
  'brigada-de-vacunacion-para-mascotas': {
    src: img2,
    alt: 'Veterinario revisando a un perro en una jornada al aire libre',
    credit: {
      author: 'U.S. Mission Uganda',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/54621517@N08/5883947883',
    },
  },
  'caminata-ecologica-por-los-senderos-del-municipio': {
    src: img3,
    alt: 'Sendero de montaña entre valles andinos',
    credit: {
      author: 'Miradas.com.br',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/56649646@N02/5621104428',
    },
  },
  'campeonato-de-microfutbol-femenino': {
    src: img4,
    alt: 'Partido de microfútbol femenino en cancha cubierta',
    credit: {
      author: 'Hariboneagle927',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=155258902',
    },
  },
  'clases-de-sistemas-para-adultos-mayores': {
    src: img5,
    alt: 'Mujer mayor usando un computador portátil en casa',
    credit: {
      author: 'Shixart1985',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=191947487',
    },
  },
  'encuentro-de-danzas-tradicionales': {
    src: img6,
    alt: 'Bailarina con vestido tradicional y la bandera de Colombia',
    credit: {
      author: 'Eneas',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/99479626@N00/5721512240',
    },
  },
  'escuela-de-musica-abre-inscripciones-para-ninos': {
    src: img7,
    alt: 'Músico tocando la trompeta',
    credit: {
      author: 'dirkneven1966',
      license: 'Dominio público',
      licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      sourceUrl: 'https://www.flickr.com/photos/146907430@N03/51300153490',
    },
  },
  'feria-escolar-de-ciencia-y-emprendimiento': {
    src: img8,
    alt: 'Estudiantes y docentes en una muestra escolar',
    credit: {
      author: 'TESS-India',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/98655236@N06/10868028913',
    },
  },
  'festival-de-bandas-reune-agrupaciones-del-departamento': {
    src: img9,
    alt: 'Banda de vientos desfilando con sus instrumentos de metal',
    credit: {
      author: 'Randy Son Of Robert',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/46042146@N00/2651120527',
    },
  },
  'jornada-de-salud-gratuita-en-el-centro-del-pueblo': {
    src: img10,
    alt: 'Personal de salud atendiendo a un paciente en consulta',
    credit: {
      author: 'AMISOM Public Information',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      sourceUrl: 'https://www.flickr.com/photos/61765479@N08/12657755495',
    },
  },
  'juntas-de-accion-comunal-presentan-sus-proyectos': {
    src: img11,
    alt: 'Reunión comunitaria con participantes sentados alrededor de mesas',
    credit: {
      author: 'MDGovpics',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/64018555@N03/8424290176',
    },
  },
  'mejoras-en-el-acueducto-de-dos-veredas': {
    src: img12,
    alt: 'Tanque y tubería de una obra de acueducto rural',
    credit: {
      author: 'USDAgov',
      license: 'Dominio público',
      licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      sourceUrl: 'https://www.flickr.com/photos/41284017@N08/9404330011',
    },
  },
  'mercado-campesino-amplia-su-horario-los-domingos': {
    src: img13,
    alt: 'Puesto de mercado con pimentones y verduras frescas',
    credit: {
      author: 'ianmalcm',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/86805724@N00/3828791073',
    },
  },
  'minga-comunitaria-para-recuperar-el-parque': {
    src: img14,
    alt: 'Jardín de un parque con vegetación y caminos de piedra',
    credit: {
      author: 'Karen Roe',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/28752865@N08/8026606049',
    },
  },
  'nuevo-alumbrado-en-calles-del-centro': {
    src: img15,
    alt: 'Luces nocturnas desenfocadas en una calle',
    credit: {
      author: 'sagesolar',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/62356799@N06/23194850299',
    },
  },
  'productores-de-cafe-reciben-capacitacion-en-poscosecha': {
    src: img16,
    alt: 'Caficultores recolectando café en un cultivo',
    credit: {
      author: 'mckaysavage',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/56796376@N00/8808037070',
    },
  },
  'siembra-de-arboles-nativos-en-la-microcuenca': {
    src: img17,
    alt: 'Grupo de voluntarios junto a árboles recién plantados',
    credit: {
      author: 'UC Davis Arboretum & Public Garden',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/47484186@N06/16795533022',
    },
  },
  'taller-de-huertas-caseras': {
    src: img18,
    alt: 'Hortalizas creciendo en una huerta casera',
    credit: {
      author: 'James P. Mann',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/22979102@N04/8429732100',
    },
  },
  'torneo-interveredal-de-futbol-llega-a-la-final': {
    src: img19,
    alt: 'Cancha de fútbol de césped lista para un partido',
    credit: {
      author: 'Sam Howzit',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      sourceUrl: 'https://www.flickr.com/photos/12508217@N08/11042943273',
    },
  },
};
