<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Clock, Mail, MapPin, Phone } from '@lucide/vue'
import { navLinks } from '@/data/nav'
import { company } from '@/data/company'
import { toTel } from '@/utils/format'
import { services } from '@/data/services'

const year = new Date().getFullYear()
const footerServices = services.slice(0, 5)
</script>

<template>
  <footer class="bg-brand-900 text-brand-100">
    <div class="container-page grid gap-8 py-10 sm:gap-10 sm:py-14 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <p class="text-lg font-bold text-white">{{ company.name }}</p>
        <p class="mt-3 max-w-xs text-sm leading-relaxed">
          Especialistas en el manejo de aguas residuales y mantenimiento de sistemas y plantas de
          tratamiento.
        </p>
      </div>

      <nav aria-label="Pie de página">
        <p class="font-semibold text-white">Navegación</p>
        <ul class="mt-3 space-y-2 text-sm">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink :to="link.to" class="inline-block py-0.5 hover:text-white hover:underline">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div>
        <p class="font-semibold text-white">Servicios</p>
        <ul class="mt-3 space-y-2 text-sm leading-snug">
          <li v-for="s in footerServices" :key="s.id">
            <RouterLink
              :to="`/servicios#${s.id}`"
              class="inline-block py-0.5 hover:text-white hover:underline"
            >
              {{ s.title }}
            </RouterLink>
          </li>
          <li class="pt-1">
            <RouterLink
              to="/servicios"
              class="inline-block py-0.5 font-medium text-brand-200 hover:text-white hover:underline"
            >
              Ver todos los servicios →
            </RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <p class="font-semibold text-white">Contacto</p>
        <ul class="mt-3 space-y-3 text-sm">
          <li class="flex items-start gap-3">
            <Phone :size="18" class="mt-0.5 shrink-0" aria-hidden="true" />
            <span class="space-y-1">
              <a
                v-for="p in company.phones"
                :key="p"
                :href="toTel(p)"
                class="block hover:text-white hover:underline"
              >
                {{ p }}
              </a>
            </span>
          </li>
          <li class="flex items-start gap-3">
            <Mail :size="18" class="mt-0.5 shrink-0" aria-hidden="true" />
            <a
              :href="`mailto:${company.email}`"
              class="break-all hover:text-white hover:underline"
            >
              {{ company.email }}
            </a>
          </li>
          <li class="flex items-start gap-3">
            <MapPin :size="18" class="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{{ company.address }}</span>
          </li>
          <li class="flex items-start gap-3">
            <Clock :size="18" class="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{{ company.hours }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-brand-800">
      <div
        class="container-page flex flex-col items-center justify-between gap-2 pt-5 pb-20 text-center text-xs text-brand-200 sm:flex-row sm:py-5 sm:text-left"
      >
        <p>© {{ year }} {{ company.name }}. Todos los derechos reservados.</p>

        <p>
          Desarrollado por
          <!-- TODO: Reemplaza este enlace por la URL real de Naxxent Solutions -->
          <a
            href="https://tu-portafolio.com"
            target="_blank"
            rel="noopener noreferrer"
            class="font-medium text-brand-100 transition-colors hover:text-white hover:underline"
          >
            Naxxent Solutions
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>