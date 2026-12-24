<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, Phone } from '@lucide/vue';
import { company } from '@/data/company'
import { toTel } from '@/utils/format'
import HeroCarousel from '@/components/home/HeroCarousel.vue'
import { heroSlides } from '@/data/heroSlides'
</script>

<template>
    <section class="overflow-hidden bg-brand-50">
        <div class="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
            <div>
                <p class="inline-flex rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-800">
                    Más de {{ company.yearsOfExperience }} años de experiencia
                </p>
                <h1
                    class="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-800 sm:text-5xl lg:text-5xl">
                    Gestionamos el agua. Protegemos el futuro.
                </h1>
                <p class="mt-5 max-w-xl text-lg text-ink-600">
                    Servicio de gestión de aguas residuales: extracción, transporte, vaciado y mantenimiento de plantas
                    de tratamiento, con altos estándares de calidad.
                </p>
                <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                    <RouterLink to="/contacto" class="btn-cta">
                        Solicita el servicio
                        <ArrowRight :size="18" aria-hidden="true" />
                    </RouterLink>
                    <a :href="toTel(company.phones[0])" class="btn-secondary">
                        <Phone :size="18" aria-hidden="true" /> Llama ahora
                    </a>
                </div>
            </div>

            
            <!-- Pieza memorable: el agua cambia de turbia a limpia al pasar por la planta -->
            <!-- <figure class="rounded-2xl border border-line-subtle bg-surface-base p-6 shadow-sm">
                <svg viewBox="0 0 480 330" class="h-auto w-full" role="img"
                    aria-label="Esquema de tratamiento: agua residual entra, se trata y sale como agua tratada">
                     
                    <path d="M80 20 V120" class="stroke-brand-700" stroke-width="8" fill="none" />
                    <path d="M80 20 V120" class="flow stroke-white" stroke-width="3" stroke-dasharray="4 8"
                        fill="none" />
                    
                    <path d="M140 205 H180" class="stroke-brand-700" stroke-width="8" fill="none" />
                    <path d="M140 205 H180" class="flow stroke-white" stroke-width="3" stroke-dasharray="4 8"
                        fill="none" />
                    <path d="M300 205 H340" class="stroke-brand-700" stroke-width="8" fill="none" />
                    <path d="M300 205 H340" class="flow stroke-white" stroke-width="3" stroke-dasharray="4 8"
                        fill="none" />
                  
                    <path d="M400 260 V295" class="stroke-brand-700" stroke-width="8" fill="none" />

                   
                    <rect x="20" y="120" width="120" height="140" rx="10" class="fill-white stroke-brand-700"
                        stroke-width="3" />
                    <rect x="26" y="150" width="108" height="104" rx="6" fill="#b5a483" />
             
                    <rect x="180" y="120" width="120" height="140" rx="10" class="fill-white stroke-brand-700"
                        stroke-width="3" />
                    <rect x="186" y="150" width="108" height="104" rx="6" class="fill-brand-200" />
                    <circle cx="215" cy="215" r="4" class="fill-white" opacity=".8" />
                    <circle cx="245" cy="190" r="3" class="fill-white" opacity=".8" />
                    <circle cx="270" cy="228" r="5" class="fill-white" opacity=".8" />
            
                    <rect x="340" y="120" width="120" height="140" rx="10" class="fill-white stroke-brand-700"
                        stroke-width="3" />
                    <rect x="346" y="150" width="108" height="104" rx="6" class="fill-brand-500" opacity=".85" />

                
                    <g class="fill-ink-800 text-[15px] font-semibold" text-anchor="middle">
                        <text x="80" y="285">Agua residual</text>
                        <text x="240" y="285">Tratamiento</text>
                        <text x="400" y="322">Agua tratada</text>
                    </g>
                </svg>
                <figcaption class="sr-only">Proceso de tratamiento de agua residual en tres etapas.</figcaption>
            </figure> -->
            <HeroCarousel :slides="heroSlides" />
        </div>
    </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
    .flow {
        animation: flow 1s linear infinite;
    }
}

@keyframes flow {
    to {
        stroke-dashoffset: -12;
    }
}
</style>
