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

import type { Project, ProjectCategory } from '@/types'
import trampaGrasaPozo from '../../public/img/projects/trampa-grasa-pozo.jpg.jpeg'
import registroInspeccion from '../../public/img/projects/registro-inspeccion.jpg.jpeg'
import mantenimientoPlanta from '../../public/img/projects/mantenimiento-planta.jpg.jpeg'
import mantenimientoLaguna from '../../public/img/projects/mantenimiento-laguna.jpg.jpeg'
import saneamientoPozo from '../../public/img/projects/saneamiento-pozo.jpg.jpeg'
import inspeccionSistemas from '../../public/img/projects/inspeccion-sistemas.jpeg'

export const projectFilters: { value: ProjectCategory | 'todo'; label: string }[] = [
  { value: 'todo', label: 'Todo' },
  { value: 'pozos', label: 'Limpieza de pozos' },
  { value: 'registros', label: 'Limpieza de registros' },
  { value: 'lagunas', label: 'Mantenimiento de lagunas' },
  { value: 'plantas', label: 'Mantenimiento de plantas' },
  { value: 'saneamiento', label: 'Saneamiento ambiental' },
]

export const projects: Project[] = [
  {
    id: 'planta-grasa',
    title: 'Limpieza de trampa de grasa y pozo séptico',
    category: 'pozos',
    image: trampaGrasaPozo,
  },
  {
    id: 'registro',
    title: 'Limpieza de registro y cámara de inspección',
    category: 'registros',
    image: registroInspeccion,
  },
  {
    id: 'mant-planta',
    title: 'Mantenimiento a planta',
    category: 'plantas',
    image: mantenimientoPlanta,
  },
  {
    id: 'mant-laguna',
    title: 'Mantenimiento de laguna',
    category: 'lagunas',
    image: mantenimientoLaguna,
  },
  {
    id: 'san-pozo',
    title: 'Saneamiento ambiental de pozo séptico',
    category: 'saneamiento',
    image: saneamientoPozo,
  },
  {
    id: 'inspeccion-integral',
    title: 'Evaluación integral y control de sistemas de tratamiento',
    category: 'plantas',
    image: inspeccionSistemas,
  },
]