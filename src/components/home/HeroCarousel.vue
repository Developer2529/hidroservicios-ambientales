<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import type { HeroSlide } from '@/types/hero';

interface Props {
  slides: HeroSlide[];
  intervalMs?: number;
}

const props = withDefaults(defineProps<Props>(), {
  intervalMs: 5000,
});

const currentIndex = ref(0);
const isPaused = ref(false);
let timerId: ReturnType<typeof setInterval> | null = null;

const goTo = (index: number) => {
  if (props.slides.length === 0) return;
  currentIndex.value = (index + props.slides.length) % props.slides.length;
};

const next = () => goTo(currentIndex.value + 1);
const prev = () => goTo(currentIndex.value - 1);

const stopAutoplay = () => {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
};

const startAutoplay = () => {
  stopAutoplay();
  if (props.slides.length <= 1 || isPaused.value) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  timerId = setInterval(next, props.intervalMs);
};

const handlePause = () => {
  isPaused.value = true;
  stopAutoplay();
};

const handleResume = () => {
  isPaused.value = false;
  startAutoplay();
};

onMounted(() => startAutoplay());
onUnmounted(() => stopAutoplay());
</script>

<template>
  <div
    class="group relative aspect-video w-full overflow-hidden rounded-2xl border border-line-subtle bg-brand-900 shadow-lg"
    role="region"
    aria-roledescription="carrusel"
    aria-label="Servicios y operaciones de Hidroservicios Ambientales"
    @mouseenter="handlePause"
    @mouseleave="handleResume"
    @focusin="handlePause"
    @focusout="handleResume"
  >
    <!-- Imágenes superpuestas con transición fade -->
    <div
      v-for="(slide, index) in slides"
      :key="slide.id"
      class="absolute inset-0 transition-opacity duration-700 ease-in-out"
      :class="index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'"
      :aria-hidden="index !== currentIndex"
    >
      <img
        :src="slide.image"
        :alt="slide.alt"
        :loading="index === 0 ? 'eager' : 'lazy'"
        class="h-full w-full object-cover"
        :style="{ objectPosition: slide.objectPosition ?? 'center' }"
      />

      <!-- Gradiente oscuro más compacto para no tapar las llantas ni la rotulación -->
      <div
        class="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-900/85 via-brand-900/35 to-transparent pb-3 pl-3.5 pr-16 pt-8 sm:pb-5 sm:pl-5 sm:pr-24 sm:pt-14"
      >
        <span
          class="inline-block rounded-full bg-accent-500 px-2.5 py-0.5 text-xs font-semibold text-ink-900"
        >
          {{ slide.tag }}
        </span>
        <p
          class="mt-1.5 max-w-md text-xs font-medium leading-snug text-surface-base sm:mt-2 sm:text-sm md:text-base"
        >
          {{ slide.caption }}
        </p>
      </div>
    </div>

    <!-- Controles anterior / siguiente -->
    <template v-if="slides.length > 1">
      <button
        type="button"
        aria-label="Imagen anterior"
        class="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-surface-base/85 text-brand-900 opacity-0 backdrop-blur-xs transition-opacity hover:bg-surface-base focus-visible:opacity-100 group-hover:opacity-100"
        @click="prev"
      >
        ‹
      </button>

      <button
        type="button"
        aria-label="Siguiente imagen"
        class="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-surface-base/85 text-brand-900 opacity-0 backdrop-blur-xs transition-opacity hover:bg-surface-base focus-visible:opacity-100 group-hover:opacity-100"
        @click="next"
      >
        ›
      </button>

      <!-- Indicadores (dots) -->
      <div class="absolute bottom-3.5 right-3.5 z-20 flex items-center gap-2 sm:bottom-5 sm:right-5">
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          :aria-label="`Ir a imagen ${index + 1}: ${slide.tag}`"
          :aria-current="index === currentIndex ? 'true' : undefined"
          class="h-2 cursor-pointer rounded-full transition-all duration-300"
          :class="
            index === currentIndex
              ? 'w-6 bg-accent-500'
              : 'w-2 bg-surface-base/60 hover:bg-surface-base'
          "
          @click="goTo(index)"
        />
      </div>
    </template>
  </div>
</template>