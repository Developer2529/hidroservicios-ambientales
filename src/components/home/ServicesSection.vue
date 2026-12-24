<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from '@lucide/vue'
import { services } from '@/data/services'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
  <section class="section-y bg-surface-muted" aria-label="¿Qué ofrecemos?">
    <div class="container-page">
      <SectionHeading
        title="¿Qué ofrecemos?"
        description="Soluciones en manejo de aguas residuales, limpieza industrial y mantenimiento preventivo."
      />

      <ul class="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4">
        <li v-for="s in services" :key="s.id">
          <RouterLink
            :to="`/servicios#${s.id}`"
            class="group flex h-full flex-col rounded-2xl border border-line-subtle bg-surface-base p-5 transition-all duration-200 hover:border-brand-200 hover:shadow-sm sm:p-6"
          >
            <span class="icon-box">
              <component :is="s.icon" :size="26" aria-hidden="true" />
            </span>

            <h3 class="mt-4 text-lg font-semibold leading-snug text-ink-900 sm:mt-5">
              {{ s.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-600">
              {{ s.summary }}
            </p>

            <span
              class="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-brand-700 group-hover:text-brand-800"
            >
              Ver detalle
              <ArrowRight
                :size="15"
                class="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </RouterLink>
        </li>
      </ul>

      <div class="mt-8 sm:mt-10">
        <RouterLink to="/servicios" class="btn-secondary w-full sm:w-auto">
          Ver detalle de servicios
        </RouterLink>
      </div>
    </div>
  </section>
</template>