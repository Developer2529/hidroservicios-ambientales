import type { PricingPlan } from '@/types'

export const pricingPlans: PricingPlan[] = [
  {
    id: 'saneamiento',
    title: 'Saneamiento',
    items: ['Transporte', 'Limpieza', 'Recolección', 'Horas de trabajo'],
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento',
    items: ['Transporte', 'Limpieza', 'Recolección', 'Horas de trabajo'],
  },
]
