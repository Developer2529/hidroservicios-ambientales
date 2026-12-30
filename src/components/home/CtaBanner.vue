<script setup lang="ts">
import { MessageCircle, Phone } from '@lucide/vue'
import { company } from '@/data/company'
import { toTel, toWhatsApp } from '@/utils/format'

const ctaWhatsappUrl = toWhatsApp(
  company.whatsapp,
  'Hola, necesito una cotización o asesoría para mi empresa o inmueble.',
)
</script>

<template>
  <section class="bg-surface-base pb-12 sm:pb-16 lg:pb-20" aria-label="Solicitud de contacto">
    <div class="container-page">
      <div
        class="rounded-2xl bg-brand-800 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[20px_20px] px-6 py-10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-12"
      >
        <div class="max-w-xl">
          <h2 class="text-2xl font-bold tracking-tight text-white text-pretty sm:text-3xl">
            ¿Necesitas una solución para tu empresa o inmueble?
          </h2>
          <p class="mt-2.5 text-base leading-relaxed text-brand-100 sm:text-lg">
            Escríbenos o llámanos y coordinamos una propuesta según lo que necesites.
          </p>
        </div>

        <div class="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
          <a
            :href="ctaWhatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-cta w-full sm:w-auto"
          >
            <MessageCircle :size="18" aria-hidden="true" />
            Contáctanos
          </a>
          <a
            :href="toTel(company.phones[0])"
            class="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <Phone :size="18" aria-hidden="true" />
            Llamar
          </a>
        </div>
      </div>
    </div>
  </section>
</template>