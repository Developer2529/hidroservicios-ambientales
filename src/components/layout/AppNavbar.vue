<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, MessageCircle, X } from '@lucide/vue'
import { navLinks } from '@/data/nav'
import { company } from '@/data/company'
import { toWhatsApp } from '@/utils/format'

const route = useRoute()
const isOpen = ref(false)

const headerWhatsappUrl = toWhatsApp(
  company.whatsapp,
  'Hola, me gustaría solicitar asesoría sobre sus servicios.',
)

// Cierra el menú móvil al navegar
watch(
  () => route.fullPath,
  () => (isOpen.value = false),
)
</script>

<template>
  <header class="sticky top-0 z-50" @keydown.esc="isOpen = false">
    <!-- Navegación principal -->
    <div class="border-b border-line-subtle bg-surface-base/90 backdrop-blur">
      <nav class="container-page flex h-16 items-center justify-between lg:h-20" aria-label="Principal">
        <RouterLink to="/" class="flex items-center gap-3" aria-label="Hidroservicios Ambientales, inicio">
          <span class="inline-flex items-center justify-center overflow-hidden rounded-lg bg-brand-300 text-white">
            <img width="60" height="60" src="../../assets/img/logo_Hidroservicios.jpg" alt="" />
          </span>
          <span class="leading-tight">
            <span class="block text-2xl font-bold text-brand-800">Hidroservicios</span>
            <span class="block text-[1rem] font-medium text-ink-600">Ambientales</span>
          </span>
        </RouterLink>

        <!-- Escritorio -->
        <ul class="hidden items-center gap-8 lg:flex">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink :to="link.to" class="nav-link" active-class="is-active">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>

        <a
          :href="headerWhatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-cta hidden py-2.5! text-sm lg:inline-flex"
        >
          <MessageCircle :size="16" aria-hidden="true" />
          Solicitar asesoría
        </a>

        <!-- Botón móvil -->
        <button
          type="button"
          class="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-brand-800 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-800 lg:hidden"
          :aria-expanded="isOpen"
          aria-controls="menu-movil"
          :aria-label="isOpen ? 'Cerrar menú' : 'Abrir menú'"
          @click="isOpen = !isOpen"
        >
          <X v-if="isOpen" :size="24" aria-hidden="true" />
          <Menu v-else :size="24" aria-hidden="true" />
        </button>
      </nav>
    </div>

    <!-- Menú móvil -->
    <div v-show="isOpen" id="menu-movil" class="border-b border-line-subtle bg-surface-base shadow-lg lg:hidden">
      <ul class="container-page flex flex-col py-2">
        <li v-for="link in navLinks" :key="link.to">
          <RouterLink
            :to="link.to"
            class="block rounded-lg px-3 py-3 text-base font-medium text-ink-800 hover:bg-brand-50"
            active-class="bg-brand-50! text-brand-800!"
          >
            {{ link.label }}
          </RouterLink>
        </li>
        <li class="py-3">
          <a
            :href="headerWhatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-cta w-full"
            @click="isOpen = false"
          >
            <MessageCircle :size="18" aria-hidden="true" />
            Solicitar asesoría
          </a>
        </li>
      </ul>
    </div>
  </header>
</template>