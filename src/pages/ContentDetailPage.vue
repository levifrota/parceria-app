<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useContentStore } from 'src/stores/content'
import { usePregnancyStore } from 'src/stores/pregnancy'
import { resolvePlaceholders } from 'src/services/profile'
import VideoPlayer from 'src/components/VideoPlayer.vue'
import AudioPlayer from 'src/components/AudioPlayer.vue'

const route = useRoute()
const contentStore = useContentStore()
const pregnancyStore = usePregnancyStore()

const content = ref(null)
const loading = ref(true)

const contentId = computed(() => route.params.id)
const isFavorite = computed(() => pregnancyStore.isFavorite(contentId.value))

const personalizedContent = computed(() =>
  resolvePlaceholders(content.value?.content, pregnancyStore.familyProfile),
)

const toggleFavorite = () => pregnancyStore.toggleFavoriteAndSave(contentId.value)

onMounted(async () => {
  loading.value = true
  content.value = await contentStore.fetchContentById(contentId.value)
  loading.value = false
})
</script>

<template>
  <q-page class="pa-page">
    <div class="bar">
      <q-btn flat round icon="arrow_back" aria-label="Voltar" @click="$router.back()" />
      <q-btn
        v-if="content"
        flat
        round
        :icon="isFavorite ? 'favorite' : 'favorite_border'"
        :color="isFavorite ? 'primary' : undefined"
        :aria-label="isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'"
        :aria-pressed="isFavorite"
        @click="toggleFavorite"
      />
    </div>

    <div v-if="loading" class="state">
      <q-spinner color="primary" size="2.5em" />
      <p class="pa-muted">Carregando conteúdo...</p>
    </div>

    <article v-else-if="content">
      <q-img
        v-if="content.imageUrl"
        :src="content.imageUrl"
        :ratio="16 / 9"
        class="cover"
        :alt="content.title"
      />
      <h1 class="pa-page-title pa-display">{{ content.title }}</h1>
      <p v-if="content.description" class="pa-page-lead">{{ content.description }}</p>

      <div v-if="content.type === 'article'" class="pa-prose" v-html="personalizedContent"></div>
      <VideoPlayer v-else-if="content.type === 'video'" :src="content.url" />
      <AudioPlayer v-else-if="content.type === 'podcast'" :src="content.url">
        <template #title>
          <span class="audio-player-title">{{ content.title }}</span>
        </template>
      </AudioPlayer>
    </article>

    <div v-else class="state" role="alert">
      <q-icon name="error_outline" size="2.5em" color="negative" />
      <p>Conteúdo não encontrado</p>
      <q-btn unelevated no-caps color="primary" label="Voltar" @click="$router.back()" />
    </div>
  </q-page>
</template>

<style scoped>
.bar {
  display: flex;
  justify-content: space-between;
}

.cover {
  margin-bottom: 20px;
  border-radius: 28px;
}

.state {
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 48px 0;
  text-align: center;
}
</style>
