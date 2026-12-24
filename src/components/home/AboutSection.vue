<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Check } from '@lucide/vue'
import { company } from '@/data/company'

const points = [
  'Altos estándares de calidad en cada trabajo.',
  'Operaciones seguras y confiables para nuestros clientes y nuestro equipo.',
  'Flota de camiones equipada para atender requerimientos de distinta escala.',
  'Cobertura en todo el territorio nacional.',
]
</script>

<template>
  <section class="section-y bg-surface-base" aria-labelledby="quienes-somos">
    <div class="container-page grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <h2 id="quienes-somos" class="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
          ¿Quiénes somos?
        </h2>
        <p class="mt-4 max-w-prose text-base leading-relaxed text-ink-600 sm:text-lg">
          Somos una empresa con más de {{ company.yearsOfExperience }} años de experiencia en el
          manejo y transporte de aguas residuales y desechos sólidos, así como en el mantenimiento
          de plantas de tratamiento, lagunas y estanques. También ofrecemos saneamiento ambiental y
          limpieza de trampas de grasa y registros.
        </p>
        <RouterLink to="/nosotros" class="btn-secondary mt-6 w-full sm:mt-8 sm:w-auto">
          Conoce más sobre nosotros
        </RouterLink>
      </div>

      <ul class="space-y-4 rounded-2xl border border-line-subtle bg-surface-muted p-6 sm:p-8">
        <li v-for="p in points" :key="p" class="flex items-start gap-3 text-ink-800">
          <Check :size="22" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
          <span class="leading-snug">{{ p }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>