<script setup>
import { computed } from 'vue'
import { usePregnancyStore } from 'src/stores/pregnancy'
import { useContentStore } from 'src/stores/content'
import ContentCard from 'src/components/ContentCard.vue'

const pregnancyStore = usePregnancyStore()
const contentStore = useContentStore()

const laborUrl = 'https://i.ibb.co/7xrsdV65/Parto.png'
const postpartumUrl = 'https://i.ibb.co/hJL9zCXd/P-s-parto.png'

const greeting = computed(() =>
  pregnancyStore.isProfileComplete ? `Olá, ${pregnancyStore.greetingMessage}!` : 'Parceria ao Lado',
)

const favoriteContents = computed(() =>
  pregnancyStore.favoriteContent.map((id) => contentStore.getContentById(id)).filter(Boolean),
)
</script>

<template>
  <q-page class="pa-page">
    <header class="hero">
      <h1 class="hero__title pa-display">{{ greeting }}</h1>
      <p class="hero__lead">Tudo sobre o parto e o pós-parto, para você estar ao lado.</p>
    </header>

    <q-banner v-if="!pregnancyStore.isProfileComplete" class="q-mb-lg" rounded>
      <template #avatar><q-icon name="person_add" color="primary" /></template>
      Complete o perfil para personalizar os textos com os nomes da família.
      <template #action>
        <q-btn flat no-caps color="primary" label="Completar" to="/profile" />
      </template>
    </q-banner>

    <div class="tiles">
      <router-link to="/labor" class="tile tile--wide">
        <q-img :src="laborUrl" :ratio="16 / 9" class="tile__img" />
        <span class="tile__text">
          <span class="tile__title pa-display">Parto</span>
          <span>Preparação e informações</span>
        </span>
      </router-link>

      <router-link to="/postpartum" class="tile">
        <q-img :src="postpartumUrl" :ratio="1" class="tile__img" />
        <span class="tile__text">
          <span class="tile__title pa-display">Pós-parto</span>
          <span>Cuidados depois do nascimento</span>
        </span>
      </router-link>

      <router-link to="/contractions" class="tile tile--plain">
        <q-icon name="timer" size="44px" color="primary" />
        <span class="tile__title pa-display">Contrações</span>
        <span class="pa-muted">Cronometre e acompanhe o intervalo</span>
      </router-link>
    </div>

    <section class="favorites" aria-labelledby="fav-title">
      <h2 id="fav-title" class="text-h5 q-mt-xl q-mb-md">Favoritos</h2>
      <div v-if="favoriteContents.length > 0" class="column q-gutter-y-md">
        <ContentCard v-for="content in favoriteContents" :key="content.id" :content="content" />
      </div>
      <p v-else class="pa-muted">Toque no coração de um conteúdo para guardá-lo aqui.</p>
    </section>
  </q-page>
</template>

<style scoped>
.hero {
  padding: 16px 0 24px;
}

.hero__title {
  margin: 0;
  font-size: 2.5rem;
  line-height: 1.1;
}

.hero__lead {
  max-width: 32ch;
  margin: 12px 0 0;
  font-size: 1.125rem;
  color: var(--pa-muted);
}

.tiles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.tile {
  position: relative;
  display: grid;
  align-content: end;
  overflow: hidden;
  min-height: 190px;
  border-radius: 28px;
  color: #fff;
  text-decoration: none;
  box-shadow: var(--pa-shadow);
}

.tile--wide {
  grid-column: 1 / -1;
  min-height: 240px;
}

.tile__img {
  position: absolute;
  inset: 0;
  height: 100%;
}

.tile__text {
  position: relative;
  display: grid;
  gap: 2px;
  padding: 48px 18px 16px;
  background: linear-gradient(to top, rgb(0 0 0 / 70%), transparent);
  font-size: 0.9375rem;
}

.tile__title {
  font-size: 1.5rem;
  line-height: 1.15;
}

.tile--plain {
  align-content: center;
  gap: 4px;
  padding: 20px;
  background: var(--pa-tint);
  color: var(--pa-ink);
  box-shadow: none;
}
</style>
