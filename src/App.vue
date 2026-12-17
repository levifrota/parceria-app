<script setup>
import { ref, onMounted } from 'vue'
import { usePregnancyStore } from 'src/stores/pregnancy'
import { useContentStore } from 'src/stores/content'
import { useAppearance } from 'src/composables/useAppearance'

const pregnancyStore = usePregnancyStore()
const contentStore = useContentStore()

// As telas só aparecem depois de ler o perfil local, para já abrirem com a cor certa
const ready = ref(false)

useAppearance()

onMounted(async () => {
  try {
    await pregnancyStore.loadFromDatabase()
  } catch (error) {
    console.error('Erro ao carregar dados locais:', error)
  } finally {
    ready.value = true
  }

  try {
    await contentStore.loadContents()
  } catch (error) {
    console.error('Erro ao carregar conteúdos do Firebase:', error)
  }
})
</script>

<template>
  <router-view v-if="ready" />
</template>
