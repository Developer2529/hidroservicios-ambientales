import {
  Anchor,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Store,
  TreePine,
} from '@lucide/vue'
import type { Sector } from '@/types'

export const sectors: Sector[] = [
  { title: 'Puertos', icon: Anchor },
  { title: 'Planteles escolares', icon: GraduationCap },
  { title: 'Comunidades rurales', icon: TreePine },
  { title: 'Industrias y zonas francas', icon: Factory },
  { title: 'Hospitales', icon: HeartPulse },
  { title: 'Hoteles', icon: Hotel },
  { title: 'Ayuntamientos municipales', icon: Landmark },
  { title: 'Torres residenciales', icon: Building2 },
  { title: 'Plazas comerciales', icon: Store },

]
