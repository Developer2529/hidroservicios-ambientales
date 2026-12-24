<script setup lang="ts">
import PageHeader from '@/components/ui/PageHeader.vue'
import ProjectsGallery from '@/components/home/ProjectsGallery.vue'
import CtaBanner from '@/components/home/CtaBanner.vue'
</script>

<template>
  <PageHeader
    title="Proyectos"
    description="Trabajos realizados en plantas de tratamiento, pozos sépticos, lagunas y registros."
  />
  <ProjectsGallery :show-heading="false" />
  <div class="pt-10 lg:pt-14">
    <CtaBanner />
  </div>
</template>