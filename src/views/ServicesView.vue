<script setup lang="ts">
import { MessageCircle } from '@lucide/vue'
import { services } from '@/data/services'
import { company } from '@/data/company'
import { toWhatsApp } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'
import SectorsSection from '@/components/home/SectorsSection.vue'
import FleetBanner from '@/components/home/FleetBanner.vue'
import PricingSection from '@/components/home/PricingSection.vue'
</script>

<template>
  <PageHeader
    title="Servicios"
    description="Soluciones en manejo de aguas residuales, limpieza industrial y mantenimiento preventivo."
  />

  <section class="bg-surface-base py-10 lg:py-12">
    <ul class="container-page divide-y divide-line-subtle">
      <li
        v-for="s in services"
        :id="s.id"
        :key="s.id"
        class="flex scroll-mt-24 flex-col gap-5 py-7 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:py-8"
      >
        <span class="icon-box shrink-0">
          <component :is="s.icon" :size="26" aria-hidden="true" />
        </span>

        <div class="min-w-0 flex-1">
          <h2 class="text-xl font-semibold text-ink-900">{{ s.title }}</h2>
          <p class="mt-1 text-ink-600">{{ s.summary }}</p>
        </div>

        <a
          :href="
            toWhatsApp(
              company.whatsapp,
              `Hola, me interesa solicitar información y cotización sobre: ${s.title}.`,
            )
          "
          target="_blank"
          rel="noopener noreferrer"
          class="btn-secondary shrink-0"
        >
          <MessageCircle :size="18" aria-hidden="true" />
          Solicita el servicio
        </a>
      </li>
    </ul>
  </section>

  <SectorsSection />
  <FleetBanner />
  <PricingSection />
</template>