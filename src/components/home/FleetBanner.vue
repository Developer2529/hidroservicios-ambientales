<script setup lang="ts">
import { Phone } from '@lucide/vue'
import { company } from '@/data/company'
import { toTel } from '@/utils/format'
</script>

<template>
  <section
    class="bg-brand-900 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[20px_20px] text-white"
  >
    <div
      class="container-page grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-5 lg:gap-12 lg:py-20"
    >
      <div v-reveal class="lg:col-span-3">
        <h2 class="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Ofrecemos un servicio rápido, eficaz y confiable.
        </h2>
        <p class="mt-4 max-w-prose text-base leading-relaxed text-brand-100 sm:text-lg">
          Contamos con camiones de succión equipados para realizar el vaciado, transporte y limpieza
          con rapidez y seguridad.
        </p>
      </div>

      <div
        v-reveal="150"
        class="border-t border-brand-800 pt-6 lg:col-span-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
      >
        <p class="text-5xl font-extrabold tracking-tight text-brand-200 tabular-nums sm:text-6xl">
          {{ company.truckCapacityLiters }}
        </p>
        <p class="mt-1 text-base text-brand-100 sm:text-lg">
          galones de capacidad de succión por camión
        </p>
        <a :href="toTel(company.phones[0])" class="btn-cta mt-6 w-full sm:w-auto">
          <Phone :size="18" aria-hidden="true" />
          ¡Llama ahora!
        </a>
      </div>
    </div>
  </section>
</template>