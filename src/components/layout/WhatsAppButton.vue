<script setup lang="ts">
import { MessageCircle } from '@lucide/vue';
import { company } from '@/data/company'

const href = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hola, quisiera información sobre sus servicios.')}`
</script>

<template>
    <a :href="href" target="_blank" rel="noopener noreferrer"
        class="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 font-semibold text-ink-900 shadow-lg transition-colors hover:bg-[#1fb558] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
        style="margin-bottom: env(safe-area-inset-bottom, 0px)">
        <MessageCircle :size="22" aria-hidden="true" />
        <span class="hidden sm:inline">Escríbenos por WhatsApp</span>
        <span class="sr-only sm:hidden">WhatsApp</span>
    </a>
</template>
