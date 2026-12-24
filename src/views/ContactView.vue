<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown, Clock, Mail, MapPin, Phone, Send } from '@lucide/vue'
import { company } from '@/data/company'
import { services } from '@/data/services'
import { sectors } from '@/data/sectors'
import { toTel } from '@/utils/format'
import PageHeader from '@/components/ui/PageHeader.vue'

interface ContactForm {
  name: string
  email: string
  phone: string
  service: string
  propertyType: string
  message: string
}

const route = useRoute()
// /contacto?servicio=<id> preselecciona el servicio
const preset = services.find((s) => s.id === route.query.servicio)

const form = reactive<ContactForm>({
  name: '',
  email: '',
  phone: '',
  service: preset?.title ?? '',
  propertyType: '',
  message: '',
})
const sent = ref(false)

function onSubmit() {
  // TODO: conectar con tu backend o servicio de formularios (Web3Forms / Formspree)
  console.log('Solicitud:', { ...form })
  sent.value = true
}
</script>

<template>
  <PageHeader
    title="Contacto"
    description="Cuéntanos qué necesitas y te respondemos con una propuesta."
  />

  <section class="bg-surface-base py-10 lg:py-12">
    <div class="container-page grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
      <form class="space-y-4 lg:col-span-3" @submit.prevent="onSubmit">
        <div class="grid items-start gap-4 sm:grid-cols-2 sm:gap-5">
          <div class="min-w-0">
            <label for="name" class="mb-1.5 block text-sm font-medium text-ink-800">
              Nombre <span class="text-brand-700" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              v-model="form.name"
              class="field w-full"
              type="text"
              placeholder="Ej. Juan Pérez"
              required
              autocomplete="name"
            />
          </div>

          <div class="min-w-0">
            <label for="phone" class="mb-1.5 block text-sm font-medium text-ink-800">
              Teléfono <span class="font-normal text-ink-600">(opcional)</span>
            </label>
            <input
              id="phone"
              v-model="form.phone"
              class="field w-full"
              type="tel"
              placeholder="(809) 555-0000"
              autocomplete="tel"
            />
          </div>
        </div>

        <div>
          <label for="email" class="mb-1.5 block text-sm font-medium text-ink-800">
            Correo electrónico <span class="text-brand-700" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            v-model="form.email"
            class="field w-full"
            type="email"
            placeholder="correo@empresa.com"
            required
            autocomplete="email"
          />
        </div>

        <div class="grid items-start gap-4 sm:grid-cols-2 sm:gap-5">
          <div class="min-w-0">
            <label for="service" class="mb-1.5 block text-sm font-medium text-ink-800">
              Servicio de interés
            </label>
            <div class="relative">
              <select id="service" v-model="form.service" class="field w-full appearance-none pr-10">
                <option value="">Selecciona uno</option>
                <option v-for="s in services" :key="s.id" :value="s.title">{{ s.title }}</option>
              </select>
              <ChevronDown
                :size="18"
                class="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-600"
                aria-hidden="true"
              />
            </div>
          </div>

          <div class="min-w-0">
            <label for="property" class="mb-1.5 block text-sm font-medium text-ink-800">
              Tipo de inmueble
            </label>
            <div class="relative">
              <select
                id="property"
                v-model="form.propertyType"
                class="field w-full appearance-none pr-10"
              >
                <option value="">Selecciona uno</option>
                <option v-for="s in sectors" :key="s.title" :value="s.title">{{ s.title }}</option>
              </select>
              <ChevronDown
                :size="18"
                class="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-600"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div>
          <label for="message" class="mb-1.5 block text-sm font-medium text-ink-800">
            Mensaje <span class="text-brand-700" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            v-model="form.message"
            class="field w-full"
            rows="4"
            placeholder="Indica el tipo de trabajo, ubicación aproximada y cualquier detalle útil."
            required
          />
        </div>

        <button type="submit" class="btn-cta w-full sm:w-auto">
          Enviar solicitud
          <Send :size="18" aria-hidden="true" />
        </button>

        <p
          v-if="sent"
          role="status"
          class="rounded-lg border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-brand-800"
        >
          Recibimos tu solicitud. Te contactaremos pronto.
        </p>
      </form>

      <aside class="lg:sticky lg:top-24 lg:col-span-2">
        <div class="rounded-2xl border border-line-subtle bg-surface-muted p-6 sm:p-8">
          <h2 class="text-lg font-bold text-ink-900">Atención directa</h2>
          <p class="mt-1 text-sm text-ink-600">Cobertura en todo el territorio nacional.</p>

          <ul class="mt-6 space-y-4 text-sm text-ink-800 sm:text-base">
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