import type { Project, ProjectCategory } from '@/types'
import trampaGrasaPozo from '../../public/img/projects/trampa-grasa-pozo.jpeg'
import registroInspeccion from '../../public/img/projects/registro-inspeccion.jpeg'
import mantenimientoPlanta from '../../public/img/projects/mantenimiento-planta.jpeg'
import mantenimientoLaguna from '../../public/img/projects/mantenimiento-laguna.jpeg'
import saneamientoPozo from '../../public/img/projects/saneamiento-pozo.jpeg'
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