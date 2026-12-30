<script setup lang="ts">
import { MessageCircle, Phone } from '@lucide/vue'
import { company } from '@/data/company'
import { toTel, toWhatsApp } from '@/utils/format'
import HeroCarousel from '@/components/home/HeroCarousel.vue'
import { heroSlides } from '@/data/heroSlides'

const heroWhatsappUrl = toWhatsApp(
  company.whatsapp,
  'Hola, me gustaría solicitar información y una cotización sobre sus servicios.',
)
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
          Somos compañía pionera con más de {{ company.yearsOfExperience }} años
        </p>

        <h1
          id="hero-titulo"
          class="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-800 text-balance sm:mt-6 sm:text-4xl lg:text-5xl"
        >
          Gestionamos el agua residual. Protegemos el futuro.
        </h1>

        <p
          class="mt-3 max-w-xl text-base leading-relaxed text-ink-600 text-pretty sm:mt-5 sm:text-lg"
        >
          Extracción, transporte y disposición final de aguas residuales, así como mantenimiento de plantas de tratamiento bajo altos estándares de calidad.
        </p>

        <div class="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
          <a
            :href="heroWhatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-cta w-full sm:w-auto"
          >
            <MessageCircle :size="18" aria-hidden="true" />
            Solicita el servicio
          </a>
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