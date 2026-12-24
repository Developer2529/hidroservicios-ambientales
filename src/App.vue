<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import WhatsAppButton from '@/components/layout/WhatsAppButton.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a href="#contenido"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-lg focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-white">
      Saltar al contenido
    </a>
    <AppNavbar />
    <main id="contenido" class="flex-1">
      <RouterView />
    </main>
    <AppFooter />
    <WhatsAppButton />
  </div>
</template>
