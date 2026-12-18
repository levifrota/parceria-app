<script setup>
import { useTemplateRef } from 'vue'
import { THEMES } from 'src/services/profile'

const model = defineModel({ type: String, required: true })

const group = useTemplateRef('group')

const select = (value) => {
  model.value = value
}

// Setas movem a seleção, como em qualquer grupo de rádio
const onKey = (event, index) => {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
  if (!step) return
  event.preventDefault()
  const next = (index + step + THEMES.length) % THEMES.length
  select(THEMES[next].value)
  group.value.querySelectorAll('[role="radio"]')[next]?.focus()
}
</script>

<template>
  <div ref="group" class="themes" role="radiogroup" aria-label="Cor do aplicativo">
    <button
      v-for="(theme, index) in THEMES"
      :key="theme.value"
      type="button"
      role="radio"
      class="themes__item"
      :aria-checked="model === theme.value"
      :tabindex="model === theme.value ? 0 : -1"
      @click="select(theme.value)"
      @keydown="onKey($event, index)"
    >
      <span class="themes__swatch" :style="{ background: theme.swatch }">
        <q-icon v-if="model === theme.value" name="check" size="24px" />
      </span>
      <span class="themes__label">{{ theme.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.themes {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.themes__item {
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: 8px 0;
  border: 0;
  border-radius: 16px;
  background: transparent;
  color: var(--pa-ink);
  font: inherit;
  cursor: pointer;
}

.themes__swatch {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  color: #24302a;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 12%);
  transition: transform 0.15s;
}

.themes__item[aria-checked='true'] .themes__swatch {
  box-shadow:
    0 0 0 3px var(--pa-surface),
    0 0 0 5px var(--pa-ink);
}

.themes__item[aria-checked='true'] .themes__label {
  font-weight: 700;
}

.themes__label {
  font-size: 0.875rem;
}
</style>
