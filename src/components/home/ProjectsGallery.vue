<script setup lang="ts">
import { computed, ref } from 'vue'
import { Camera } from '@lucide/vue'
import { projectFilters, projects } from '@/data/projects'
import type { ProjectCategory } from '@/types'
import SectionHeading from '@/components/ui/SectionHeading.vue'

withDefaults(defineProps<{ showHeading?: boolean }>(), {
  showHeading: true,
})

const active = ref<ProjectCategory | 'todo'>('todo')
const visible = computed(() =>
  active.value === 'todo' ? projects : projects.filter((p) => p.category === active.value),
)
</script>

<template>
  <section :class="[showHeading ? 'section-y' : 'py-10 lg:py-14', 'bg-surface-muted']">
    <div class="container-page">
      <SectionHeading
        v-if="showHeading"
        v-reveal
        title="Proyectos recientes"
        description="Detalle de los proyectos realizados de forma exitosa."
      />

      <div
        v-reveal="showHeading ? 80 : 0"
        :class="showHeading ? 'mt-6 sm:mt-8' : 'mt-0'"
        class="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pt-1 pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:p-0"
        role="group"
        aria-label="Filtrar proyectos"
      >
        <button
          v-for="f in projectFilters"
          :key="f.value"
          type="button"
          :aria-pressed="active === f.value"
          class="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
          :class="
            active === f.value
              ? 'border-brand-800 bg-brand-800 text-white'
              : 'border-line-subtle bg-surface-base text-ink-800 hover:border-brand-700'
          "
          @click="active = f.value"
        >
          {{ f.label }}
        </button>
      </div>

      <ul class="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        <li
          v-for="(p, i) in visible"
          :key="p.id"
          v-reveal="Math.min(i, 5) * 70"
        >
          <article
            class="group h-full overflow-hidden rounded-2xl border border-line-subtle bg-surface-base transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-md"
          >
<div
              class="aspect-square overflow-hidden"
              :class="p.fit === 'contain' ? 'bg-brand-50' : 'bg-brand-100'"
            >
              <img
                v-if="p.image"
                :src="p.image"
                :alt="p.title"
                loading="lazy"
                class="h-full w-full transition-transform duration-500 ease-out"
                :class="[
                  p.fit === 'contain' ? 'object-contain p-1.5' : 'object-cover',
                  p.cropBorder
                    ? 'scale-108 group-hover:scale-114'
                    : 'group-hover:scale-105',
                ]"
                :style="{ objectPosition: p.objectPosition ?? 'center' }"
              />
              <div
                v-else
                class="flex h-full items-center justify-center text-brand-700"
                aria-hidden="true"
              >
                <Camera :size="40" />
              </div>
            </div>
            <h3 class="p-4 text-base font-semibold leading-snug text-ink-900 sm:p-5 sm:text-lg">
              {{ p.title }}
            </h3>
          </article>
        </li>
      </ul>

      <p v-if="!visible.length" class="mt-8 text-ink-600">
        No hay proyectos en esta categoría todavía.
      </p>
    </div>
  </section>
</template>