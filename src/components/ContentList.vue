<script setup>
import { computed } from 'vue'
import { useContentStore } from 'src/stores/content'
import ContentCard from 'src/components/ContentCard.vue'

defineProps({
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  items: { type: Array, required: true },
})

const contentStore = useContentStore()

const loading = computed(() => contentStore.loading)
const error = computed(() => contentStore.error)
const refresh = () => contentStore.refreshContents()
</script>

<template>
  <q-page class="pa-page">
    <div class="head">
      <h1 class="pa-page-title pa-display">{{ title }}</h1>
      <q-btn
        flat
        round
        icon="refresh"
        aria-label="Atualizar conteúdos"
        :loading="loading"
        @click="refresh"
      />
    </div>
    <p v-if="lead" class="pa-page-lead">{{ lead }}</p>

    <div v-if="loading && items.length === 0" class="state">
      <q-spinner color="primary" size="2.5em" />
      <p class="pa-muted">Carregando conteúdos...</p>
    </div>

    <div v-else-if="error" class="state" role="alert">
      <q-icon name="error_outline" size="2.5em" color="negative" />
      <p>{{ error }}</p>
      <q-btn unelevated no-caps color="primary" label="Tentar novamente" @click="refresh" />
    </div>

    <div v-else-if="items.length > 0" class="column q-gutter-y-md">
      <ContentCard v-for="content in items" :key="content.id" :content="content" />
    </div>

    <div v-else class="state">
      <q-icon name="article" size="2.5em" class="pa-muted" />
      <p class="pa-muted">Ainda não há conteúdos aqui.</p>
    </div>
  </q-page>
</template>

<style scoped>
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.state {
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 48px 0;
  text-align: center;
}
</style>
