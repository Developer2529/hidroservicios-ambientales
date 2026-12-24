<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from '@lucide/vue'
import FaqAccordion from '@/components/faq/FaqAccordion.vue'
import { featuredFaqs } from '@/data/faq'
</script>

<template>
  <section class="section-y bg-surface-base" aria-labelledby="faq-titulo">
    <div class="container-page grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      <div class="lg:sticky lg:top-24 lg:col-span-4">
        <span
          class="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800"
        >
          Resolvemos tus dudas
        </span>

        <h2
          id="faq-titulo"
          class="mt-4 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl"
        >
          Preguntas frecuentes
        </h2>

        <p class="mt-3 text-base leading-relaxed text-ink-600 text-pretty">
          Respuestas rápidas sobre nuestros servicios, mantenimiento y cómo solicitar una
          cotización.
        </p>

        <RouterLink
          to="/faq"
          class="group mt-6 inline-flex items-center gap-2 font-semibold text-brand-700 transition-colors hover:text-brand-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
        >
          Ver todas las preguntas
          <ArrowRight
            :size="18"
            class="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </RouterLink>
      </div>

      <div class="min-w-0 lg:col-span-8">
        <FaqAccordion :items="featuredFaqs" :open-first="true" />
      </div>
    </div>
  </section>
</template>