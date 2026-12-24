import type { Component } from 'vue'

export interface NavLink {
  label: string
  to: string
}

export interface Service {
  id: string
  title: string
  summary: string
  icon: Component
}

export interface Sector {
  title: string
  icon: Component
}

export interface PricingPlan {
  id: string
  title: string
  items: string[]
}

export type ProjectCategory = 'pozos' | 'registros' | 'lagunas' | 'plantas' | 'saneamiento'

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  /** URL de la foto (opcional). Sin foto se muestra un bloque con ícono. */
  image?: string
}

export type FaqCategory = 'servicios' | 'mantenimiento' | 'cotizacion' | 'cobertura'

export interface FaqItem {
  id: string
  question: string
  answer: string
  category: FaqCategory
  /** Si es true, aparece en el resumen de la página de Inicio. */
  featured?: boolean
}