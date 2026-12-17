<script setup>
import { computed } from 'vue'
import { usePregnancyStore } from 'src/stores/pregnancy'
import { useContractionTimer } from 'src/composables/useContractionTimer'
import { formatClock, formatSpan } from 'src/services/format'
import ContractionHistory from 'src/components/ContractionHistory.vue'

const RING_MS = 60000
const RING_LENGTH = 2 * Math.PI * 46

const store = usePregnancyStore()
const { isRunning, elapsedMs, toggle } = useContractionTimer()

const ringOffset = computed(() => RING_LENGTH * (1 - (elapsedMs.value % RING_MS) / RING_MS))
const last = computed(() => store.contractions.at(-1) ?? null)
const frequency = computed(() => {
  const f = store.contractionFrequency
  return f === null ? null : `${String(f).replace('.', ',')} min`
})
const status = computed(() => (isRunning.value ? 'Contração em andamento' : ''))
</script>

<template>
  <div class="timer">
    <div class="timer__stage">
      <button
        type="button"
        class="orb"
        :class="{ 'orb--running': isRunning }"
        :aria-label="isRunning ? 'Finalizar contração' : 'Iniciar contração'"
        @click="toggle"
      >
        <svg class="orb__ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="orb__track" cx="50" cy="50" r="46" />
          <circle
            v-if="isRunning"
            class="orb__progress"
            cx="50"
            cy="50"
            r="46"
            :stroke-dasharray="RING_LENGTH"
            :stroke-dashoffset="ringOffset"
          />
        </svg>
        <span class="orb__clock">{{ formatClock(elapsedMs) }}</span>
        <span class="orb__hint">{{ isRunning ? 'Toque ao terminar' : 'Toque ao começar' }}</span>
      </button>
      <p class="sr-only" role="status">{{ status }}</p>
    </div>

    <dl class="timer__stats">
      <div>
        <dt>Frequência média</dt>
        <dd>{{ frequency ?? '—' }}</dd>
      </div>
      <div>
        <dt>Última duração</dt>
        <dd>{{ last ? formatSpan(last.duration) : '—' }}</dd>
      </div>
      <div>
        <dt>Registradas</dt>
        <dd>{{ store.contractions.length }}</dd>
      </div>
    </dl>

    <ContractionHistory />
  </div>
</template>

<style scoped>
.timer__stage {
  display: flex;
  justify-content: center;
  padding: 16px 0 28px;
}

.orb {
  position: relative;
  display: grid;
  place-content: center;
  gap: 2px;
  width: min(72vw, 260px);
  aspect-ratio: 1;
  border: 0;
  border-radius: 50%;
  background: var(--pa-tint);
  color: var(--pa-ink);
  font: inherit;
  text-align: center;
  cursor: pointer;
  box-shadow: var(--pa-shadow-lift);
  transition:
    background-color 0.25s,
    color 0.25s;
}

.orb--running {
  background: var(--pa-primary);
  color: var(--pa-on-primary);
  animation: breathe 5s ease-in-out infinite;
}

.orb__ring {
  position: absolute;
  inset: 8px;
  width: calc(100% - 16px);
  height: calc(100% - 16px);
  transform: rotate(-90deg);
  fill: none;
  stroke-width: 2.5;
}

.orb__track {
  stroke: currentcolor;
  opacity: 0.18;
}

.orb__progress {
  stroke: currentcolor;
  stroke-linecap: round;
}

.orb__clock {
  font-size: 3.25rem;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.orb__hint {
  font-size: 0.9375rem;
  font-weight: 600;
}

@keyframes breathe {
  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.035);
  }
}

.timer__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 0 0 32px;
  padding: 16px 8px;
  border-radius: 24px;
  background: var(--pa-surface);
  box-shadow: var(--pa-shadow);
  text-align: center;
}

.timer__stats dt {
  font-size: 0.8125rem;
  color: var(--pa-muted);
}

.timer__stats dd {
  margin: 2px 0 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
