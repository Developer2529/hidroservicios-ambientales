import type { Project, ProjectCategory } from '@/types'

export const projectFilters: { value: ProjectCategory | 'todo'; label: string }[] = [
  { value: 'todo', label: 'Todo' },
  { value: 'pozos', label: 'Limpieza de pozos' },
  { value: 'registros', label: 'Limpieza de registros' },
  { value: 'lagunas', label: 'Mantenimiento de lagunas' },
  { value: 'plantas', label: 'Mantenimiento de plantas' },
  { value: 'saneamiento', label: 'Saneamiento ambiental' },
]

// Guarda las fotos en public/img/projects/ y verifica que nombre y extensión coincidan.
export const projects: Project[] = [
  {
    id: 'planta-grasa',
    title: 'Limpieza de trampa de grasa y pozo séptico',
    category: 'pozos',
    image: '../../public/img/projects/trampa-grasa-pozo.jpg.jpeg',
  },
  {
    id: 'registro',
    title: 'Limpieza de registro y cámara de inspección',
    category: 'registros',
    image: '../../public/img/projects/registro-inspeccion.jpg.jpeg',
  },
  {
    id: 'mant-planta',
    title: 'Mantenimiento a planta',
    category: 'plantas',
    image: '../../public/img/projects/mantenimiento-planta.jpg.jpeg',
  },
  {
    id: 'mant-laguna',
    title: 'Mantenimiento de laguna',
    category: 'lagunas',
    image: '../../public/img/projects/mantenimiento-laguna.jpg.jpeg',
  },
  {
    id: 'san-pozo',
    title: 'Saneamiento ambiental de pozo séptico',
    category: 'saneamiento',
    image: '../../public/img/projects/saneamiento-pozo.jpg.jpeg',
  },
  {
    id: 'inspeccion-integral',
    title: 'Evaluación integral y control de sistemas de tratamiento',
    category: 'plantas',
    image: '../../public/img/projects/inspeccion-sistemas.jpeg',
  },
]