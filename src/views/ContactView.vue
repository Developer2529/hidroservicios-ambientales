<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from '@lucide/vue'
import { company } from '@/data/company'
import { services } from '@/data/services'
import { toTel, toWhatsApp } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'

const route = useRoute()

// Si entran desde /contacto?servicio=<id>, preconfigura el mensaje principal
const preset = computed(() => services.find((s) => s.id === route.query.servicio))

const primaryWhatsappUrl = computed(() =>
  toWhatsApp(
    company.whatsapp,
    preset.value
      ? `Hola, me gustaría solicitar información y cotización sobre: ${preset.value.title}.`
      : 'Hola, me gustaría solicitar información y una cotización sobre sus servicios.',
  ),
)
</script>

<template>
  <PageHeader
    title="Contacto"
    description="Escríbenos directo por WhatsApp y te respondemos con una propuesta, sin formularios ni esperas."
  />

  <section class="bg-surface-base py-10 lg:py-12">
    <div class="container-page grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
      <!-- Columna principal: WhatsApp directo -->
      <div class="min-w-0 space-y-6 lg:col-span-3">
        <!-- Tarjeta principal -->
        <div
          class="rounded-2xl bg-brand-800 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[20px_20px] p-6 text-white sm:p-8"
        >
          <p
            class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white sm:text-sm"
          >
            <span class="size-2 rounded-full bg-brand-300" aria-hidden="true" />
            WhatsApp Business · {{ company.hours }}
          </p>

          <h2 class="mt-4 text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            {{
              preset
                ? `Cotiza: ${preset.title}`
                : 'Solicita tu servicio o cotización por WhatsApp'
            }}
          </h2>

          <p class="mt-2.5 max-w-xl text-base leading-relaxed text-brand-100 text-pretty">
            Envíanos un mensaje con el servicio que necesitas y tu ubicación. Nuestro equipo te
            orienta y coordina la atención directamente por chat.
          </p>

          <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              :href="primaryWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-cta w-full sm:w-auto"
            >
              <MessageCircle :size="18" aria-hidden="true" />
              Escribir por WhatsApp
            </a>
            <a
              :href="toTel(company.phones[0])"
              class="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <Phone :size="18" aria-hidden="true" />
              Llamar {{ company.phones[0] }}
            </a>
          </div>

          <!-- <p class="mt-5 text-sm text-brand-100/90">
            Tip: para cotizar más rápido, indica el tipo de inmueble, sector o ciudad y cualquier
            detalle útil (puedes enviar fotos directo en el chat).
          </p> -->
        </div>

        <!-- Accesos rápidos por servicio -->
        <div>
          <h3 class="text-base font-bold text-ink-900 sm:text-lg">
            O inicia el chat según el servicio que necesitas
          </h3>
          <p class="mt-1 text-sm text-ink-600">
            Cada opción abre WhatsApp con el mensaje listo para enviar.
          </p>

          <div class="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              v-for="s in services"
              :key="s.id"
              :href="
                toWhatsApp(
                  company.whatsapp,
                  `Hola, me interesa solicitar información y cotización sobre: ${s.title}.`,
                )
              "
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-center gap-3.5 rounded-xl border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              :class="
                preset?.id === s.id
                  ? 'border-brand-700 bg-brand-50'
                  : 'border-line-subtle bg-surface-base hover:border-brand-700 hover:bg-brand-50'
              "
            >
              <span class="icon-box size-10 shrink-0">
                <component :is="s.icon" :size="20" aria-hidden="true" />
              </span>

              <span class="min-w-0 flex-1 text-sm font-semibold leading-snug text-ink-900">
                {{ s.title }}
              </span>

              <ChevronRight
                :size="18"
                class="shrink-0 text-ink-600 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-800"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      <!-- Barra lateral: datos directos -->
      <aside class="lg:sticky lg:top-24 lg:col-span-2">
        <div class="rounded-2xl border border-line-subtle bg-surface-muted p-6 sm:p-8">
          <h2 class="text-lg font-bold text-ink-900">Atención directa</h2>
          <p class="mt-1 text-sm text-ink-600">Cobertura en todo el territorio nacional.</p>

          <ul class="mt-6 space-y-4 text-sm text-ink-800 sm:text-base">
            <li class="flex items-start gap-3.5">
              <MessageCircle :size="20" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
              <a
                :href="primaryWhatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="leading-snug hover:text-brand-800 hover:underline"
              >
                <span class="block font-semibold text-ink-900">WhatsApp Business</span>
                <span>{{ company.phones[0] }}</span>
              </a>
            </li>
            <li class="flex items-start gap-3.5">
              <Phone :size="20" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
              <span class="space-y-1">
                <a
                  v-for="p in company.phones"
                  :key="p"
                  :href="toTel(p)"
                  class="block hover:text-brand-800 hover:underline"
                >
                  {{ p }}
                </a>
              </span>
            </li>
            <li class="flex items-start gap-3.5">
              <Mail :size="20" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
              <a
                :href="`mailto:${company.email}`"
                class="break-all hover:text-brand-800 hover:underline"
              >
                {{ company.email }}
              </a>
            </li>
            <li class="flex items-start gap-3.5">
              <MapPin :size="20" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
              <span class="leading-snug">{{ company.address }}</span>
            </li>
            <li class="flex items-start gap-3.5">
              <Clock :size="20" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
              <span class="leading-snug">{{ company.hours }}</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>