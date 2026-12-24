<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>

<template>
  <section class="bg-brand-50">
    <div class="container-page py-8 sm:py-10 lg:py-12">
      <h1 class="text-3xl font-extrabold tracking-tight text-brand-800 sm:text-4xl lg:text-5xl">
        {{ title }}
      </h1>
      <p
        v-if="description"
        class="mt-3 max-w-3xl text-base leading-relaxed text-ink-600 sm:text-lg"
      >
        {{ description }}
      </p>
    </div>
  </section>
</template>