import { watch } from 'vue'
import { useQuasar } from 'quasar'
import { usePregnancyStore } from 'src/stores/pregnancy'

// Aplica a paleta (data-theme) e o modo claro/escuro escolhidos no perfil
export function useAppearance() {
  const $q = useQuasar()
  const store = usePregnancyStore()

  watch(
    () => store.familyProfile.theme,
    (theme) => document.body.setAttribute('data-theme', theme),
    { immediate: true },
  )

  watch(
    () => store.familyProfile.colorMode,
    (mode) => $q.dark.set(mode === 'auto' ? 'auto' : mode === 'dark'),
    { immediate: true },
  )
}
