<script setup lang="ts">
import { Check, Clock, Eye, MapPin, Target, Truck } from '@lucide/vue'
import { company } from '@/data/company'
import PageHeader from '@/components/ui/PageHeader.vue'
import CtaBanner from '@/components/home/CtaBanner.vue'

const points = [
  'Altos estándares de calidad en cada intervención.',
  'Operaciones seguras y confiables para nuestros clientes y nuestro equipo.',
  'Flota de camiones equipada para atender requerimientos de distinta escala.',
]

const stats = [
  {
    icon: Clock,
    value: `+${company.yearsOfExperience}`,
    label: 'Años de experiencia en el sector',
  },
  {
    icon: Truck,
    value: `${company.truckCapacityLiters} L`,
    label: 'Capacidad de succión por camión',
  },
  {
    icon: MapPin,
    value: 'Nacional',
    label: 'Cobertura en todo el territorio',
  },
]

// TODO: Confirmar estos textos de Misión y Visión con el cliente antes de publicar.
const pillars = [
  {
    icon: Target,
    title: 'Misión',
    description:
      'Brindar soluciones seguras, eficientes y responsables en el manejo de aguas residuales y mantenimiento de sistemas de tratamiento, protegiendo la continuidad operativa de nuestros clientes y el entorno.',
  },
  {
    icon: Eye,
    title: 'Visión',
    description:
      'Consolidarnos como un referente nacional en saneamiento ambiental y gestión de aguas residuales, reconocidos por la calidad técnica, el cumplimiento y la confianza construida durante décadas.',
  },
]
</script>

<template>
  <PageHeader
    title="¿Quiénes somos?"
    :description="`Más de ${company.yearsOfExperience} años ofreciendo soluciones de saneamiento ambiental y manejo de aguas residuales en todo el país.`"
  />

  <section class="section-y bg-surface-base">
    <div class="container-page grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <div class="max-w-prose space-y-4 text-base leading-relaxed text-ink-600 sm:text-lg">
        <p>
          Somos una empresa con más de {{ company.yearsOfExperience }} años de experiencia en el
          manejo y transporte de aguas residuales y desechos sólidos, así como en el mantenimiento
          de plantas de tratamiento, lagunas y estanques. También ofrecemos saneamiento ambiental y
          limpieza de trampas de grasa y registros.
        </p>
        <p>
          Durante décadas hemos atendido a clientes residenciales, comerciales e industriales en
          todo el territorio nacional.
        </p>
      </div>

      <ul class="space-y-4 rounded-2xl border border-line-subtle bg-surface-muted p-6 sm:p-8">
        <li v-for="p in points" :key="p" class="flex items-start gap-3 text-ink-800">
          <Check :size="22" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
          <span class="leading-snug">{{ p }}</span>
        </li>
      </ul>
    </div>
  </section>

  <section class="border-y border-line-subtle bg-surface-muted py-10 sm:py-12">
    <div class="container-page grid gap-5 sm:grid-cols-3 sm:gap-6">
      <div
        v-for="item in stats"
        :key="item.label"
        class="flex items-center gap-4 rounded-2xl border border-line-subtle bg-surface-base p-5 sm:p-6"
      >
        <div
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"
        >
          <component :is="item.icon" :size="24" aria-hidden="true" />
        </div>
        <div class="min-w-0">
          <p class="text-2xl font-extrabold tracking-tight text-brand-800 tabular-nums sm:text-3xl">
            {{ item.value }}
          </p>
          <p class="mt-0.5 text-sm leading-snug text-ink-600">{{ item.label }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section-y bg-surface-base">
    <div class="container-page grid gap-6 md:grid-cols-2">
      <article
        v-for="pillar in pillars"
        :key="pillar.title"
        class="rounded-2xl border border-line-subtle bg-surface-muted p-6 sm:p-8"
      >
        <div
          class="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-800"
        >
          <component :is="pillar.icon" :size="22" aria-hidden="true" />
        </div>
        <h2 class="mt-4 text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
          {{ pillar.title }}
        </h2>
        <p class="mt-3 max-w-prose leading-relaxed text-ink-600">
          {{ pillar.description }}
        </p>
      </article>
    </div>
  </section>

  <CtaBanner />
</template>