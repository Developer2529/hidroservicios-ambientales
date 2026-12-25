<!-- <script setup lang="ts">
import { processSteps } from '@/data/process'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
    <section class="section-y bg-brand-50">
        <div class="container-page">
            <SectionHeading title="Cómo trabajamos"
                description="Un proceso claro, de la primera visita a la operación diaria." />
       
            <ol class="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                <li v-for="(step, i) in processSteps" :key="step.title" class="border-t-4 border-brand-700 pt-6">
                    <div class="flex items-center justify-between">
                        <span class="text-4xl font-extrabold text-brand-800">{{ i + 1 }}</span>
                        <component :is="step.icon" :size="28" class="text-brand-700" aria-hidden="true" />
                    </div>
                    <h3 class="mt-4 text-xl font-semibold text-ink-900">{{ step.title }}</h3>
                    <p class="mt-2 text-ink-600">{{ step.description }}</p>
                </li>
            </ol>
        </div>
    </section>
</template> -->

<script setup lang="ts">
// Desactivado: ya no se utiliza @/data/process
</script>

<template>
  <div v-if="false" />
</template>