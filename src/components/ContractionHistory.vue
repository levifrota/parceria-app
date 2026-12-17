<script setup>
import { ref, computed } from 'vue'
import { useQuasar, date } from 'quasar'
import { usePregnancyStore } from 'src/stores/pregnancy'
import { formatSpan } from 'src/services/format'

const PAGE_SIZE = 10

const $q = useQuasar()
const store = usePregnancyStore()

const selecting = ref(false)
const selectedIds = ref([])
const visibleCount = ref(PAGE_SIZE)

// Mais recentes primeiro; o intervalo é medido até a contração anterior
const rows = computed(() => {
  const list = store.contractions.filter((c) => c.duration !== null).reverse()
  return list.map((c, i) => ({
    ...c,
    interval: list[i + 1] ? c.timestamp - list[i + 1].timestamp : null,
  }))
})
const visibleRows = computed(() => rows.value.slice(0, visibleCount.value))
const hiddenCount = computed(() => Math.max(0, rows.value.length - visibleCount.value))
const allSelected = computed(
  () => rows.value.length > 0 && selectedIds.value.length === rows.value.length,
)

const countLabel = (n) => `${n} ${n === 1 ? 'contração' : 'contrações'}`
const pastLabel = (n, one, many) => (n === 1 ? one : many)
const timeLabel = (ts) => date.formatDate(ts, 'HH:mm')
const dayLabel = (ts) => date.formatDate(ts, 'DD/MM/YYYY')

const startSelecting = (id) => {
  selecting.value = true
  selectedIds.value = id === undefined ? [] : [id]
}

const stopSelecting = () => {
  selecting.value = false
  selectedIds.value = []
}

const toggleAll = () => {
  selectedIds.value = allSelected.value ? [] : rows.value.map((c) => c.id)
}

const announceUndo = (removed) => {
  $q.notify({
    message: `${countLabel(removed.length)} ${pastLabel(removed.length, 'excluída', 'excluídas')}`,
    timeout: 6000,
    actions: [
      {
        label: 'Desfazer',
        color: 'white',
        handler: () => store.restoreContractions(removed),
      },
    ],
  })
}

const removeOne = async (id) => {
  const removed = await store.deleteContractions([id])
  if (removed.length) announceUndo(removed)
}

const confirmThen = (message, action) => {
  $q.dialog({
    title: 'Excluir do histórico?',
    message,
    ok: { label: 'Excluir', flat: true, color: 'negative' },
    cancel: { label: 'Cancelar', flat: true },
  }).onOk(action)
}

const removeSelected = () => {
  const ids = [...selectedIds.value]
  if (!ids.length) return
  confirmThen(
    `${countLabel(ids.length)} ${pastLabel(ids.length, 'será removida', 'serão removidas')} do histórico.`,
    async () => {
      const removed = await store.deleteContractions(ids)
      stopSelecting()
      if (removed.length) announceUndo(removed)
    },
  )
}

const removeAll = () => {
  confirmThen('Todo o histórico de contrações será apagado.', async () => {
    const removed = await store.clearContractionsAndDatabase()
    stopSelecting()
    if (removed.length) announceUndo(removed)
  })
}
</script>

<template>
  <section class="history" aria-labelledby="history-title">
    <div class="history__head">
      <h2 id="history-title" class="text-h6 q-ma-none">Histórico</h2>
      <div v-if="rows.length > 0 && !selecting" class="row no-wrap q-gutter-x-xs">
        <q-btn flat dense no-caps color="primary" label="Selecionar" @click="startSelecting()" />
        <q-btn flat dense no-caps color="negative" label="Limpar tudo" @click="removeAll" />
      </div>
      <div v-else-if="selecting" class="row no-wrap q-gutter-x-xs">
        <q-btn
          flat
          dense
          no-caps
          color="primary"
          :label="allSelected ? 'Limpar seleção' : 'Selecionar tudo'"
          @click="toggleAll"
        />
        <q-btn flat dense no-caps label="Cancelar" @click="stopSelecting" />
      </div>
    </div>

    <div v-if="rows.length === 0" class="history__empty">
      Nenhuma contração ainda. Toque no círculo quando a primeira começar.
    </div>

    <q-list v-else class="history__list">
      <q-item
        v-for="row in visibleRows"
        :key="row.id"
        :tag="selecting ? 'label' : 'div'"
        :clickable="selecting"
        class="history__row"
      >
        <q-item-section v-if="selecting" side>
          <q-checkbox
            v-model="selectedIds"
            :val="row.id"
            :aria-label="`Selecionar contração das ${timeLabel(row.timestamp)}`"
          />
        </q-item-section>

        <q-item-section>
          <q-item-label class="text-weight-bold">{{ timeLabel(row.timestamp) }}</q-item-label>
          <q-item-label caption>{{ dayLabel(row.timestamp) }}</q-item-label>
        </q-item-section>

        <q-item-section side class="history__metrics">
          <span>Duração {{ formatSpan(row.duration) }}</span>
          <span v-if="row.interval !== null" class="pa-muted">
            Intervalo {{ formatSpan(row.interval) }}
          </span>
        </q-item-section>

        <q-item-section v-if="!selecting" side>
          <q-btn
            flat
            round
            dense
            icon="delete_outline"
            color="negative"
            :aria-label="`Excluir contração das ${timeLabel(row.timestamp)}`"
            @click="removeOne(row.id)"
          />
        </q-item-section>
      </q-item>
    </q-list>

    <q-btn
      v-if="hiddenCount > 0"
      flat
      no-caps
      color="primary"
      class="full-width q-mt-sm"
      :label="`Mostrar mais ${Math.min(hiddenCount, PAGE_SIZE)}`"
      @click="visibleCount += PAGE_SIZE"
    />

    <div v-if="selecting" class="history__bar">
      <span aria-live="polite">
        {{ countLabel(selectedIds.length) }}
        {{ pastLabel(selectedIds.length, 'selecionada', 'selecionadas') }}
      </span>
      <q-btn
        unelevated
        no-caps
        color="negative"
        icon="delete_outline"
        :label="`Excluir (${selectedIds.length})`"
        :disable="selectedIds.length === 0"
        @click="removeSelected"
      />
    </div>
  </section>
</template>

<style scoped>
.history__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.history__empty {
  padding: 24px 8px;
  text-align: center;
  color: var(--pa-muted);
}

.history__row {
  border-bottom: 1px solid var(--pa-line);
  border-radius: 0;
}

.history__row:last-child {
  border-bottom: 0;
}

.history__metrics {
  align-items: flex-end;
  font-size: 0.875rem;
  text-align: right;
}

.history__bar {
  position: sticky;
  bottom: calc(var(--pa-tabbar-h) + 8px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
  padding: 10px 10px 10px 18px;
  border-radius: 999px;
  background: var(--pa-surface);
  box-shadow: var(--pa-shadow-lift);
}
</style>
