<script setup lang="ts">
import { computed, ref } from 'vue'
import { MessageCircle, Phone } from '@lucide/vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import FaqAccordion from '@/components/faq/FaqAccordion.vue'
import { faqCategoryLabels, faqs } from '@/data/faq'
import { company } from '@/data/company'
import { toTel, toWhatsApp } from '@/utils/format'
import type { FaqCategory } from '@/types'

type FilterKey = FaqCategory | 'todas'

const categories: FilterKey[] = ['todas', 'servicios', 'mantenimiento', 'cotizacion', 'cobertura']
const activeCategory = ref<FilterKey>('todas')

const filteredFaqs = computed(() =>
  activeCategory.value === 'todas'
    ? faqs
    : faqs.filter((item) => item.category === activeCategory.value),
)

const faqWhatsappUrl = toWhatsApp(
  company.whatsapp,
  'Hola, tengo una duda sobre sus servicios y me gustaría recibir asesoría.',
)
</script>

<template>
  <PageHeader
    title="Preguntas frecuentes"
    description="Respuestas sobre nuestros servicios de aguas residuales, planes preventivos y cotizaciones."
  />

  <section class="bg-surface-base py-10 lg:py-12">
    <div class="container-page grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <div class="min-w-0 lg:col-span-8">
        <!-- Filtros por categoría -->
        <div
          class="-mx-1 mb-6 flex flex-nowrap gap-2 overflow-x-auto px-1 pt-1 pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mb-8 sm:flex-wrap sm:overflow-visible sm:p-0"
          role="group"
          aria-label="Filtrar preguntas por categoría"
        >
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
            :class="
              activeCategory === cat
                ? 'border-brand-800 bg-brand-800 text-white'
                : 'border-line-subtle bg-surface-muted text-ink-800 hover:border-brand-700 hover:bg-brand-50 hover:text-brand-800'
            "
            :aria-pressed="activeCategory === cat"
            @click="activeCategory = cat"
          >
            {{ faqCategoryLabels[cat] }}
          </button>
        </div>

        <FaqAccordion :key="activeCategory" :items="filteredFaqs" :open-first="true" />
      </div>

      <!-- Tarjeta lateral fija en escritorio -->
      <aside class="lg:sticky lg:top-24 lg:col-span-4">
        <div class="rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:p-7">
          <h2 class="text-xl font-bold text-brand-800">¿Aún tienes alguna duda?</h2>
          <p class="mt-2 text-sm leading-relaxed text-ink-600 sm:text-base">
            Escríbenos o llámanos y te orientamos según el servicio que necesite tu empresa o
            inmueble.
          </p>

          <div class="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              :href="faqWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-cta w-full sm:w-auto lg:w-full"
            >
              <MessageCircle :size="18" aria-hidden="true" />
              Solicitar asesoría
            </a>
            <a :href="toTel(company.phones[0])" class="btn-secondary w-full sm:w-auto lg:w-full">
              <Phone :size="18" aria-hidden="true" />
              Llamar
            </a>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>