<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from '@lucide/vue'
import type { FaqItem } from '@/types'

interface Props {
  items: FaqItem[]
  openFirst?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  openFirst: true,
})

const openId = ref<string | null>(props.openFirst ? (props.items[0]?.id ?? null) : null)

const toggle = (id: string) => {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <div class="space-y-3">
    <div
      v-for="item in items"
      :key="item.id"
      class="overflow-hidden rounded-xl border border-line-subtle bg-surface-base transition-colors"
      :class="{ 'border-brand-200': openId === item.id }"
    >
      <h3>
        <button
          :id="`faq-btn-${item.id}`"
          type="button"
          class="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink-800 transition-colors hover:bg-brand-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-800 sm:px-6 sm:py-5"
          :aria-expanded="openId === item.id"
          :aria-controls="`faq-panel-${item.id}`"
          @click="toggle(item.id)"
        >
          <span>{{ item.question }}</span>
          <ChevronDown
            :size="20"
            aria-hidden="true"
            class="shrink-0 text-brand-700 transition-transform duration-300 motion-reduce:transition-none"
            :class="{ 'rotate-180': openId === item.id }"
          />
        </button>
      </h3>

      <div
        :id="`faq-panel-${item.id}`"
        role="region"
        :aria-labelledby="`faq-btn-${item.id}`"
        :aria-hidden="openId !== item.id"
        class="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
        :class="openId === item.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      >
        <div class="overflow-hidden">
          <p class="px-5 pb-5 text-sm leading-relaxed text-ink-600 sm:px-6 sm:text-base">
            {{ item.answer }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>