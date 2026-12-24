<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
    <section class="section-y">
        <div class="container-page">
            <h1 class="text-4xl font-extrabold text-brand-800">No encontramos esa página</h1>
            <p class="mt-3 text-lg text-ink-600">Puede que el enlace haya cambiado. Vuelve al inicio o contáctanos.</p>
            <div class="mt-8 flex gap-3">
                <RouterLink to="/" class="btn-cta">Ir al inicio</RouterLink>
                <RouterLink to="/contacto" class="btn-secondary">Contacto</RouterLink>
            </div>
        </div>
    </section>
</template>
