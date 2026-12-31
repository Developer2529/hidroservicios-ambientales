import {
  CircleDot,
  Droplets,
  Factory,
  Filter,
  Gauge,
  Trash2,
  Truck,
  Waves,
  ArrowDownToLine,
  Construction,
} from '@lucide/vue'
import type { Service } from '@/types'

// Los títulos son los del sitio anterior. Los resúmenes son propuestos: validar con el cliente.
export const services: Service[] = [
  {
    id: 'plantas',
    title: 'Mantenimiento a plantas de tratamiento de aguas residuales',
    summary: 'Limpieza y mantenimiento para que tu planta opere con normalidad.',
    icon: Factory,
  },
  {
    id: 'lagunas',
    title: 'Mantenimiento de lagunas artificiales y estanques',
    summary: 'Limpieza y retiro de lodos en lagunas y estanques.',
    icon: Waves,
  },
  {
    id: 'pozos-septicos',
    title: 'Saneamiento ambiental de pozos sépticos',
    summary: 'Vaciado y saneamiento de pozos sépticos.',
    icon: Droplets,
  },
  {
    id: 'trampas-grasas',
    title: 'Limpieza de trampas de grasas',
    summary: 'Retiro de grasas para evitar obstrucciones y malos olores.',
    icon: Filter,
  },
  {
    id: 'registros',
    title: 'Limpieza de registros y cámaras de inspección',
    summary: 'Desobstrucción y limpieza de registros y cámaras.',
    icon: CircleDot,
  },
  {
    id: 'carcamo',
    title: 'Limpieza de cárcamo de bombeo',
    summary: 'Limpieza del cárcamo para proteger tus equipos de bombeo.',
    icon: Gauge,
  },
  {
    id: 'desechos-solidos',
    title: 'Retiro de desechos sólidos industriales en contenedores',
    summary: 'Retiro y transporte de desechos sólidos en contenedores.',
    icon: Trash2,
  },
  {
    id: 'pozo-lodosal',
    title: 'Extracción de pozo lodosal',
    summary: 'Extracción de lodos con camiones de succión.',
    icon: Truck,
  },
  {
    id: 'camion-grua-plataforma-bivial',
    title: 'Camión grúa, plataforma y bivial',
    summary:
      'Servicio y soporte con camión grúa, plataforma y equipo bivial para maniobras, traslado y trabajos operativos en campo.',
    icon: Construction,
  },
  {
    id: 'hidrolavado-alta-presion',
    title: 'Máquinas de altísima presión',
    summary:
      'Bombas de agua de altísima presión para la limpieza profunda de grandes superficies verticales y horizontales.',
    icon: Gauge,
  },
  {
    id: 'perforacion-pozos',
    title: 'Perforación de pozos para agua y filtrantes',
    summary:
      'Perforación de pozos para abastecimiento de agua y pozos filtrantes para el drenaje y disposición adecuada de aguas residuales y pluviales.',
    icon: ArrowDownToLine,
  },
]
