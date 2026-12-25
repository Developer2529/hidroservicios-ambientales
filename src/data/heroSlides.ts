import type { HeroSlide } from '@/types/hero';
import foto1 from '../../public/img/hero/foto_1.jpeg'
import foto2 from '../../public/img/hero/foto_2.jpeg'
import foto3 from '../../public/img/hero/foto_3.jpeg'

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: foto3,
    alt: 'Operación y monitoreo de planta de tratamiento de aguas residuales',
    tag: 'Plantas de tratamiento',
    caption: 'Operación y mantenimiento preventivo bajo estándares de calidad.',
  },
  {
    id: 2,
    image: foto2,
    alt: 'Camión de succión y transporte de aguas residuales en servicio industrial',
    tag: 'Extracción y transporte',
    caption: 'Unidades equipadas para vaciado y traslado seguro.',
  },
  {
    id: 3,
    image: foto1,
    alt: 'Técnicos evaluando parámetros de agua tratada en instalaciones',
    tag: 'Asesoría ambiental',
    caption: 'Más de 34 años acompañando empresas en República Dominicana.',
  },
];
