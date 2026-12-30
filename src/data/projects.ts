import type { Project, ProjectCategory } from '@/types'

export const projectFilters: { value: ProjectCategory | 'todo'; label: string }[] = [
  { value: 'todo', label: 'Todo' },
  { value: 'pozos', label: 'Limpieza de pozos' },
  { value: 'registros', label: 'Limpieza de registros' },
  { value: 'lagunas', label: 'Mantenimiento de lagunas artificiales' },
  { value: 'plantas', label: 'Mantenimiento a planta de tratamiento' },
  { value: 'saneamiento', label: 'Saneamiento ambiental' },
]

export const projects: Project[] = [
  {
    id: 'planta-grasa',
    title: 'Limpieza de trampa de grasa y pozo séptico',
    category: 'pozos',
    image: '/img/projects/trampa-grasa-pozo.jpeg',
  },
  {
    id: 'registro',
    title: 'Limpieza de registro y cámara de inspección',
    category: 'registros',
    image: '/img/projects/registro-inspeccion.jpeg',
  },
  {
    id: 'mant-planta',
    title: 'Mantenimiento a planta de tratamiento',
    category: 'plantas',
    image: '/img/projects/mantenimiento-planta.jpeg',
  },
  {
    id: 'mant-laguna',
    title: 'Mantenimiento de lagunas artificiales',
    category: 'lagunas',
    image: '/img/projects/mantenimiento-laguna.jpeg',
  },
  {
    id: 'san-pozo',
    title: 'Saneamiento ambiental de pozo séptico',
    category: 'saneamiento',
    image: '/img/projects/saneamiento-pozo.jpeg',
  },
  {
    id: 'inspeccion-integral',
    title: 'Evaluación integral y control de sistemas de tratamiento',
    category: 'plantas',
    image: '/img/projects/inspeccion-sistemas.jpeg',
  },
]