<script setup lang="ts">
import { sectors } from '@/data/sectors'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
  <section class="section-y bg-brand-50">
    <div class="container-page">
      <SectionHeading
        v-reveal
        title="¿A quién atendemos?"
        description="Nuestros servicios están dirigidos a inmuebles de diferentes índoles, entre ellas:"
      />
      <ul
        v-reveal="100"
        class="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line-subtle bg-line-subtle sm:mt-10 sm:grid-cols-2 lg:grid-cols-3"
      >
        <li
          v-for="s in sectors"
          :key="s.title"
          class="flex min-w-0 items-center gap-3 bg-surface-base p-4 transition-colors duration-200 hover:bg-brand-50/70 sm:gap-4 sm:p-6 sm:odd:last:col-span-2 lg:odd:last:col-span-1"
        >
          <component :is="s.icon" :size="28" class="shrink-0 text-brand-700" aria-hidden="true" />
          <span class="min-w-0 font-semibold leading-snug text-ink-900">{{ s.title }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>