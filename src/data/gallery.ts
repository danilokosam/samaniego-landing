/**
 * Galería de fiestas (carrusel).
 *
 * Todas las fotos tienen licencia libre de Wikimedia Commons que permite uso comercial con atribución
 * (CC0, CC BY, CC BY-SA). Se redimensionaron para la web (CC BY-SA: la versión adaptada mantiene la licencia).
 * El crédito (autor, licencia y fuente) se muestra bajo cada imagen.
 *
 * ⚠️ No son fotos tomadas en Samaniego: las del carnaval son de Pasto y las de bandas de Sincelejo
 * (imágenes ilustrativas). Sustituir por fotos de Samaniego con permiso cuando existan.
 * Dar crédito NO basta para usar fotos con copyright: hace falta licencia o permiso del autor.
 */
import type { GalleryImage } from '@/types';
import bandasConcierto from '@assets/images/fiestas/bandas-concierto-noche.jpg';
import bandasTarima from '@assets/images/fiestas/bandas-tarima.jpg';
import carroza2024 from '@assets/images/fiestas/carnaval-carroza-2024.jpg';
import comparsaTigres from '@assets/images/fiestas/carnaval-comparsa-tigres.jpg';
import comparsaZamponas from '@assets/images/fiestas/carnaval-comparsa-zamponas.jpg';
import desfile6Enero from '@assets/images/fiestas/carnaval-desfile-6-enero.jpg';
import talco from '@assets/images/fiestas/carnaval-talco.jpg';

const BY_SA_4 = {
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
};

export const gallery: GalleryImage[] = [
  {
    id: 'carnaval-carroza-2024',
    src: carroza2024,
    alt: 'Carroza multicolor con un gran rostro pintado en el desfile del Carnaval de Negros y Blancos',
    title: 'Carroza del carnaval',
    place: 'Carnaval de Negros y Blancos · Pasto, 6 de enero de 2024',
    festivity: 'carnaval-de-negros-y-blancos',
    author: 'Carmen Quetama',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:CARNAVAL_DE_NEGROS_Y_BLANCOS_2024.jpg',
  },
  {
    id: 'bandas-concierto-noche',
    src: bandasConcierto,
    alt: 'Calle colonial iluminada de noche con público frente a una tarima durante un encuentro de bandas',
    title: 'Encuentro de bandas',
    place: 'Imagen ilustrativa · Encuentro Nacional de Bandas, Sincelejo',
    festivity: 'concurso-departamental-de-bandas',
    author: 'Jesse96buelvas',
    ...BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Encuentro_Nacional_de_Bandas_Sincelejo.jpg',
  },
  {
    id: 'carnaval-comparsa-zamponas',
    src: comparsaZamponas,
    alt: 'Músicos de una comparsa con trajes y tocados coloridos tocando zampoñas',
    title: 'Comparsa "Canto a la Tierra"',
    place: 'Carnaval de Negros y Blancos, Pasto 2024',
    festivity: 'carnaval-de-negros-y-blancos',
    author: 'Jhonsca',
    ...BY_SA_4,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Canto_a_la_Tierra_2024_-_Carnaval_de_Negros_y_Blancos_2024.jpg',
  },
  {
    id: 'bandas-tarima',
    src: bandasTarima,
    alt: 'Banda de vientos con uniforme blanco interpretando sobre una tarima',
    title: 'Banda en concurso',
    place: 'Imagen ilustrativa · Banda San Juan Bautista de Caimito, Sincelejo',
    festivity: 'concurso-departamental-de-bandas',
    author: 'Jesse96buelvas',
    ...BY_SA_4,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Encuentro_Nacional_de_Bandas_Sincelejo._Banda_San_Juan_Bautista_de_Caimito,_Sucre,_Colombia.jpg',
  },
  {
    id: 'carnaval-comparsa-tigres',
    src: comparsaTigres,
    alt: 'Comparsa con trajes de tigre y acordeón desfilando entre el público',
    title: 'Desfile Magno',
    place: 'Carnaval de Negros y Blancos, Pasto 2024',
    festivity: 'carnaval-de-negros-y-blancos',
    author: 'Jhonsca',
    ...BY_SA_4,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Desfile_Magno_2024_-_Carnaval_de_Negros_y_Blancos_2024_(Pasto).jpg',
  },
  {
    id: 'carnaval-desfile-6-enero',
    src: desfile6Enero,
    alt: 'Gran figura artesanal de colores avanzando entre la multitud del desfile',
    title: 'Desfile del 6 de enero',
    place: 'Carnaval de Negros y Blancos, Pasto',
    festivity: 'carnaval-de-negros-y-blancos',
    author: 'Hanksol',
    ...BY_SA_4,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Comparsa_del_desfile_del_carnaval_de_Pasto_6_de_enero_04.jpg',
  },
  {
    id: 'carnaval-talco',
    src: talco,
    alt: 'Nube de talco blanco sobre los participantes del juego del carnaval',
    title: 'El juego del talco',
    place: 'Carnaval de Negros y Blancos, Pasto',
    festivity: 'carnaval-de-negros-y-blancos',
    author: 'camiloAndres',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Talco_en_Carnaval_de_Blancos_y_Negros.jpg',
  },
];
