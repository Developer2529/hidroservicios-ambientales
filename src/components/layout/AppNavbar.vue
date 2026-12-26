<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {  Menu, X } from '@lucide/vue';
// import {  Mail, Phone,  } from '@lucide/vue';
import { navLinks } from '@/data/nav'
// import { company } from '@/data/company'

const route = useRoute()
const isOpen = ref(false)

// Cierra el menú móvil al navegar
watch(() => route.fullPath, () => (isOpen.value = false))
</script>

<template>
    <header class="sticky top-0 z-50" @keydown.esc="isOpen = false">
        <!-- Barra de contacto (solo escritorio) -->
        <!-- <div class="hidden bg-brand-900 text-sm text-brand-100 lg:block">
            <div class="container-page flex h-9 items-center justify-end gap-6">
                <a :href="`tel:${company.phone.replace(/[^+\d]/g, '')}`"
                    class="inline-flex items-center gap-2 hover:text-white">
                    <Phone :size="14" aria-hidden="true" /> {{ company.phone }}
                </a>
                <a :href="`mailto:${company.email}`" class="inline-flex items-center gap-2 hover:text-white">
                    <Mail :size="14" aria-hidden="true" /> {{ company.email }}
                </a>
            </div>
        </div> -->

        <!-- Navegación principal -->
        <div class="border-b border-line-subtle bg-surface-base/90 backdrop-blur">
            <nav class="container-page flex h-16 items-center justify-between lg:h-20" aria-label="Principal">
                <RouterLink to="/" class="flex items-center gap-3" aria-label="Hidroservicios Ambientales, inicio">
                    <span class="inline-flex items-center justify-center rounded-lg bg-brand-300 text-white">
                        <!-- <Droplets :size="22" aria-hidden="true" /> -->
                        <img width="60" height="60" src="../../assets/img/favicon.ico.png" alt="">
                    </span>
                    <span class="leading-tight">
                        <span class="block text-2xl font-bold text-brand-800">Hidroservicios</span>
                        <!-- <span class="block text-base font-bold text-brand-800">Ambientales</span> -->
                        <span class="block text-[1rem] font-medium text-ink-600">Ambientales</span>
                    </span>
                </RouterLink>

                <!-- Escritorio -->
                <ul class="hidden items-center gap-8 lg:flex">
                    <li v-for="link in navLinks" :key="link.to">
                        <RouterLink :to="link.to" class="nav-link" active-class="is-active">{{ link.label }}
                        </RouterLink>
                    </li>
                </ul>

                <RouterLink to="/contacto" class="btn-cta hidden py-2.5! text-sm lg:inline-flex">
                    Solicitar asesoría
                </RouterLink>

                <!-- Botón móvil -->
                <button type="button"
                    class="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-brand-800 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-800 lg:hidden"
                    :aria-expanded="isOpen" aria-controls="menu-movil"
                    :aria-label="isOpen ? 'Cerrar menú' : 'Abrir menú'" @click="isOpen = !isOpen">
                    <X v-if="isOpen" :size="24" aria-hidden="true" />
                    <Menu v-else :size="24" aria-hidden="true" />
                </button>
            </nav>
        </div>

        <!-- Menú móvil -->
        <div v-show="isOpen" id="menu-movil" class="border-b border-line-subtle bg-surface-base shadow-lg lg:hidden">
            <ul class="container-page flex flex-col py-2">
                <li v-for="link in navLinks" :key="link.to">
                    <RouterLink :to="link.to"
                        class="block rounded-lg px-3 py-3 text-base font-medium text-ink-800 hover:bg-brand-50"
                        active-class="!bg-brand-50 !text-brand-800">
                        {{ link.label }}
                    </RouterLink>
                </li>
                <li class="py-3">
                    <RouterLink to="/contacto" class="btn-cta w-full">Solicitar asesoría</RouterLink>
                </li>
            </ul>
        </div>
    </header>
</template>
