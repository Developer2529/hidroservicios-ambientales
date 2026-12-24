<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>

<template>
  <div class="max-w-3xl">
    <h2 class="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{{ title }}</h2>
    <p
      v-if="description"
      class="mt-3 text-base leading-relaxed text-ink-600 text-pretty sm:text-lg"
    >
      {{ description }}
    </p>
  </div>
</template>