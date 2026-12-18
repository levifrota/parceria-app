<script setup>
import { computed } from 'vue'
import { useContentStore } from 'src/stores/content'
import ContentList from 'src/components/ContentList.vue'

const contentStore = useContentStore()

const items = computed(() =>
  [...contentStore.contents.labor].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
)
</script>

<template>
  <ContentList title="Parto" lead="Preparação e informações para o grande dia." :items="items" />
</template>
