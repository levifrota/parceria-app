<script setup>
import { computed } from 'vue'
import { useContentStore } from 'src/stores/content'
import ContentList from 'src/components/ContentList.vue'

const contentStore = useContentStore()

const items = computed(() =>
  [...contentStore.contents.postpartum].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
)
</script>

<template>
  <ContentList
    title="Pós-parto"
    lead="Cuidados com o bebê e com a família depois do nascimento."
    :items="items"
  />
</template>
