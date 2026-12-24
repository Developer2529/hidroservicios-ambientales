<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, Phone } from '@lucide/vue'
import { company } from '@/data/company'
import { toTel } from '@/utils/format'
import HeroCarousel from '@/components/home/HeroCarousel.vue'
import { heroSlides } from '@/data/heroSlides'
</script>

<template>
  <section class="overflow-x-clip bg-brand-50" aria-labelledby="hero-titulo">
    <div
      class="container-page grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:py-16 xl:py-20"
    >
      <div class="min-w-0">
        <p
          class="inline-flex rounded-full bg-brand-100 px-3.5 py-1 text-xs font-semibold text-brand-800 sm:px-4 sm:py-1.5 sm:text-sm"
        >
          Más de {{ company.yearsOfExperience }} años de experiencia
        </p>

        <h1
          id="hero-titulo"
          class="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-800 text-balance sm:mt-6 sm:text-4xl lg:text-5xl"
        >
          Gestionamos el agua. Protegemos el futuro.
        </h1>

        <p
          class="mt-3 max-w-xl text-base leading-relaxed text-ink-600 text-pretty sm:mt-5 sm:text-lg"
        >
          Gestión integral de aguas residuales: vaciado, extracción, transporte y mantenimiento de
          plantas de tratamiento bajo altos estándares de calidad.
        </p>

        <div class="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
          <RouterLink to="/contacto" class="btn-cta w-full sm:w-auto">
            Solicita el servicio
            <ArrowRight :size="18" aria-hidden="true" />
          </RouterLink>
          <a :href="toTel(company.phones[0])" class="btn-secondary w-full sm:w-auto">
            <Phone :size="18" aria-hidden="true" />
            Llama ahora
          </a>
        </div>
      </div>

      <div class="min-w-0">
        <HeroCarousel :slides="heroSlides" />
      </div>
    </div>
  </section>
</template>