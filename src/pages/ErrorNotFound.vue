<template>
  <div class="fullscreen text-center q-pa-md flex flex-center not-found">
    <div>
      <h1 class="pa-display q-ma-none" style="font-size: 4rem">404</h1>
      <p class="text-h6 pa-muted q-mt-sm">Esta página não existe.</p>

      <q-btn class="q-mt-lg" color="primary" unelevated to="/" label="Voltar ao início" no-caps />
    </div>
  </div>
</template>

<style scoped>
.not-found {
  background: var(--pa-bg);
  color: var(--pa-ink);
}
</style>

<script setup>
//
</script>
