import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { usePregnancyStore } from 'src/stores/pregnancy'

export function useContractionTimer() {
  const store = usePregnancyStore()
  const now = ref(Date.now())
  let intervalId = null

  const isRunning = computed(() => store.activeContraction !== null)
  const elapsedMs = computed(() =>
    isRunning.value ? Math.max(0, now.value - store.activeContraction.startedAt) : 0,
  )

  watch(
    isRunning,
    (running) => {
      clearInterval(intervalId)
      if (running) {
        now.value = Date.now()
        intervalId = setInterval(() => {
          now.value = Date.now()
        }, 250)
      }
    },
    { immediate: true },
  )

  onBeforeUnmount(() => clearInterval(intervalId))

  const toggle = () => (isRunning.value ? store.stopContraction() : store.startContraction())

  return { isRunning, elapsedMs, toggle }
}
