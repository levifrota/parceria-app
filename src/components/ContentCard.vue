<script setup>
import { computed } from 'vue'
import { usePregnancyStore } from 'src/stores/pregnancy'

const props = defineProps({
  content: {
    type: Object,
    required: true,
  },
})

const TYPES = {
  video: { label: 'Vídeo', icon: 'play_circle' },
  podcast: { label: 'Podcast', icon: 'headphones' },
  article: { label: 'Artigo', icon: 'article' },
}

const store = usePregnancyStore()

const type = computed(() => TYPES[props.content.type] ?? TYPES.article)
const isFavorite = computed(() => store.isFavorite(props.content.id))

const toggleFavorite = () => store.toggleFavoriteAndSave(props.content.id)
</script>

<template>
  <article class="card">
    <router-link :to="`/content/${content.id}`" class="card__link">
      <q-img :src="content.imageUrl" :ratio="1" class="card__img">
        <template #error>
          <div class="absolute-full flex flex-center card__fallback">
            <q-icon name="image" size="32px" />
          </div>
        </template>
      </q-img>

      <div class="card__body">
        <span class="card__type">
          <q-icon :name="type.icon" size="16px" />
          {{ type.label }}
        </span>
        <h3 class="card__title">{{ content.title }}</h3>
        <p v-if="content.description" class="card__desc">{{ content.description }}</p>
      </div>
    </router-link>

    <q-btn
      flat
      round
      dense
      class="card__fav"
      :icon="isFavorite ? 'favorite' : 'favorite_border'"
      :color="isFavorite ? 'primary' : undefined"
      :aria-label="isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'"
      :aria-pressed="isFavorite"
      @click="toggleFavorite"
    />
  </article>
</template>

<style scoped>
.card {
  position: relative;
  border-radius: 24px;
  background: var(--pa-surface);
  box-shadow: var(--pa-shadow);
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: var(--pa-shadow-lift);
}

.card__link {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 56px 12px 12px;
  border-radius: 24px;
  color: inherit;
  text-decoration: none;
}

.card__img {
  flex: 0 0 88px;
  width: 88px;
  border-radius: 16px;
}

.card__fallback {
  background: var(--pa-tint);
  color: var(--pa-muted);
}

.card__body {
  min-width: 0;
}

.card__type {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px 2px 6px;
  border-radius: 999px;
  background: var(--pa-tint);
  color: var(--pa-ink);
  font-size: 0.8125rem;
  font-weight: 600;
}

.card__title {
  margin: 6px 0 2px;
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.3;
}

.card__desc {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: var(--pa-muted);
  font-size: 0.875rem;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.card__fav {
  position: absolute;
  top: 8px;
  right: 8px;
}
</style>
