<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Check } from '@lucide/vue';
import { pricingPlans } from '@/data/pricing'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
    <section class="section-y">
        <div class="container-page">
            <SectionHeading title="Precios por servicio"
                description="Disponemos de diferentes precios de acuerdo al tipo de proyecto." />
            <div class="mt-10 grid gap-6 md:grid-cols-2">
                <article v-for="plan in pricingPlans" :key="plan.id"
                    class="flex flex-col rounded-2xl border border-line-subtle p-8">
                    <h3 class="text-2xl font-bold text-brand-800">{{ plan.title }}</h3>
                    <p class="mt-1 text-sm text-ink-600">Incluye:</p>
                    <ul class="mt-4 flex-1 space-y-3">
                        <li v-for="item in plan.items" :key="item" class="flex items-center gap-3 text-ink-800">
                            <Check :size="20" class="shrink-0 text-brand-700" aria-hidden="true" /> {{ item }}
                        </li>
                    </ul>
                    <RouterLink to="/contacto" class="btn-cta mt-8">Solicita el servicio</RouterLink>
                </article>
            </div>
        </div>
    </section>
</template>
