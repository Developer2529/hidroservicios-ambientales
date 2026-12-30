<script setup lang="ts">
import { Check, MessageCircle } from '@lucide/vue'
import { pricingPlans } from '@/data/pricing'
import { company } from '@/data/company'
import { toWhatsApp } from '@/utils/format'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
  <section class="section-y bg-surface-base" aria-label="Precios por servicio">
    <div class="container-page">
      <SectionHeading
        title="Precios por servicio"
        description="Disponemos de diferentes precios de acuerdo al tipo de proyecto."
      />

      <div class="mt-8 grid gap-6 sm:mt-10 md:grid-cols-2">
        <article
          v-for="plan in pricingPlans"
          :key="plan.id"
          class="flex flex-col rounded-2xl border border-line-subtle bg-surface-base p-6 sm:p-8"
        >
          <!-- <h3 class="text-2xl font-bold text-brand-800">{{ plan.title }}</h3> -->
          <p class="text-sm font-medium text-ink-600">Incluye:</p>

          <ul class="mt-4 flex-1 space-y-3">
            <li
              v-for="item in plan.items"
              :key="item"
              class="flex items-start gap-3 text-ink-800"
            >
              <Check :size="20" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>

          <a
            :href="
              toWhatsApp(
                company.whatsapp,
                `Hola, me interesa solicitar una cotización.`,
                // `Hola, me interesa solicitar una cotización para: ${plan.title}.`,
              )
            "
            target="_blank"
            rel="noopener noreferrer"
            class="btn-cta mt-8 w-full"
          >
            <MessageCircle :size="18" aria-hidden="true" />
            Solicita tu cotización aquí
          </a>
        </article>
      </div>
    </div>
  </section>
</template>