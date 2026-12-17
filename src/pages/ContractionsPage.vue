<template>
  <q-page class="pa-page">
    <h1 class="pa-page-title pa-display">Contrações</h1>
    <p class="pa-page-lead">Registre cada contração para acompanhar a frequência e a duração.</p>

    <ContractionTimer />
  </q-page>
</template>

<script setup>
import ContractionTimer from 'src/components/ContractionTimer.vue'
</script>
