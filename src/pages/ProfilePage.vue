<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import { usePregnancyStore } from 'src/stores/pregnancy'
import {
  BABY_COUNT_OPTIONS,
  BABY_SEX_OPTIONS,
  resizeSexes,
  suggestTheme,
} from 'src/services/profile'
import ThemePicker from 'src/components/ThemePicker.vue'

const SAVE_DELAY_MS = 400

const store = usePregnancyStore()

const { babyName, gestanteName, partnerName, userRole, babyCount, babySexes, theme, colorMode } =
  store.familyProfile
const form = ref({
  babyName,
  gestanteName,
  partnerName,
  userRole,
  babyCount,
  babySexes: [...babySexes],
  theme,
  colorMode,
})

// Uma cor escolhida à mão não é trocada quando o sexo dos bebês muda
const themeTouched = ref(form.value.theme !== suggestTheme(form.value.babySexes))

const roleOptions = [
  { label: 'Papai', value: 'papai', icon: 'man' },
  { label: 'Mamãe', value: 'mamae', icon: 'woman' },
  { label: 'Parceria', value: 'parceria', icon: 'diversity_3' },
]

const colorModeOptions = [
  { label: 'Automático', value: 'auto' },
  { label: 'Claro', value: 'light' },
  { label: 'Escuro', value: 'dark' },
]

const saved = ref(false)
let saveTimer = null

const flushSave = async () => {
  clearTimeout(saveTimer)
  saveTimer = null
  await store.saveFamilyProfile()
  saved.value = true
}

// A tela reage na hora; a gravação no aparelho espera a pessoa terminar de digitar
watch(
  form,
  (value) => {
    store.updateFamilyProfile({ ...value, namesConfirmed: true })
    saved.value = false
    clearTimeout(saveTimer)
    saveTimer = setTimeout(flushSave, SAVE_DELAY_MS)
  },
  { deep: true },
)

const suggestThemeIfUntouched = () => {
  if (!themeTouched.value) form.value.theme = suggestTheme(form.value.babySexes)
}

const onBabyCount = (count) => {
  form.value.babyCount = count
  form.value.babySexes = resizeSexes(form.value.babySexes, count)
  suggestThemeIfUntouched()
}

const onBabySex = (index, value) => {
  form.value.babySexes[index] = value
  suggestThemeIfUntouched()
}

const sexLabel = (index) =>
  form.value.babyCount > 1 ? `Sexo do bebê ${index + 1}` : 'Sexo do bebê'

const onTheme = (value) => {
  themeTouched.value = true
  form.value.theme = value
}

onBeforeUnmount(() => {
  if (saveTimer) flushSave()
})
</script>

<template>
  <q-page class="pa-page">
    <h1 class="pa-page-title pa-display">Perfil e ajustes</h1>
    <p class="pa-page-lead">
      Os nomes personalizam os textos do aplicativo. Tudo fica salvo só neste aparelho.
    </p>

    <section class="pa-panel form-block" aria-labelledby="family-title">
      <h2 id="family-title" class="text-h6 q-ma-none">Família</h2>

      <q-input
        v-model="form.gestanteName"
        label="Nome da gestante"
        outlined
        clearable
        autocomplete="off"
      >
        <template #prepend><q-icon name="pregnant_woman" /></template>
      </q-input>

      <q-input
        v-model="form.partnerName"
        label="Nome da parceria"
        hint="Quem acompanha a gestação"
        outlined
        clearable
        autocomplete="off"
      >
        <template #prepend><q-icon name="diversity_1" /></template>
      </q-input>

      <div role="group" aria-labelledby="role-label">
        <div id="role-label" class="form-block__label">Como você prefere ser chamado(a)?</div>
        <q-btn-toggle
          v-model="form.userRole"
          :options="roleOptions"
          spread
          no-caps
          unelevated
          toggle-color="primary"
        />
      </div>
    </section>

    <section class="pa-panel form-block" aria-labelledby="baby-title">
      <h2 id="baby-title" class="text-h6 q-ma-none">
        {{ form.babyCount > 1 ? 'Bebês' : 'Bebê' }}
      </h2>

      <q-select
        :model-value="form.babyCount"
        :options="BABY_COUNT_OPTIONS"
        label="Quantos bebês?"
        outlined
        emit-value
        map-options
        behavior="menu"
        @update:model-value="onBabyCount"
      >
        <template #prepend><q-icon name="groups" /></template>
      </q-select>

      <q-input
        v-model="form.babyName"
        :label="form.babyCount > 1 ? 'Nomes dos bebês' : 'Nome do bebê'"
        :hint="form.babyCount > 1 ? 'Opcional. Separe os nomes com vírgula.' : undefined"
        outlined
        clearable
        autocomplete="off"
      >
        <template #prepend><q-icon name="child_care" /></template>
      </q-input>

      <q-select
        v-for="(sex, index) in form.babySexes"
        :key="index"
        :model-value="sex"
        :options="BABY_SEX_OPTIONS"
        :label="sexLabel(index)"
        :hint="index === 0 ? 'Opcional. Só sugere uma cor, que você pode trocar.' : undefined"
        outlined
        emit-value
        map-options
        behavior="menu"
        @update:model-value="onBabySex(index, $event)"
      >
        <template #prepend><q-icon name="wc" /></template>
      </q-select>
    </section>

    <section class="pa-panel form-block" aria-labelledby="look-title">
      <h2 id="look-title" class="text-h6 q-ma-none">Aparência</h2>

      <ThemePicker :model-value="form.theme" @update:model-value="onTheme" />

      <div role="group" aria-labelledby="mode-label">
        <div id="mode-label" class="form-block__label">Modo de cor</div>
        <q-btn-toggle
          v-model="form.colorMode"
          :options="colorModeOptions"
          spread
          no-caps
          unelevated
          toggle-color="primary"
        />
      </div>
    </section>

    <p class="saved pa-muted" role="status">
      {{ saved ? 'Alterações salvas neste aparelho.' : '' }}
    </p>

    <q-list class="more">
      <q-item clickable to="/about">
        <q-item-section avatar><q-icon name="info_outline" /></q-item-section>
        <q-item-section>Sobre o projeto</q-item-section>
        <q-item-section side><q-icon name="chevron_right" /></q-item-section>
      </q-item>
      <q-item clickable to="/references">
        <q-item-section avatar><q-icon name="menu_book" /></q-item-section>
        <q-item-section>Referências bibliográficas</q-item-section>
        <q-item-section side><q-icon name="chevron_right" /></q-item-section>
      </q-item>
    </q-list>
  </q-page>
</template>

<style scoped>
.form-block {
  display: grid;
  gap: 20px;
  margin-bottom: 20px;
}

.form-block__label {
  margin-bottom: 8px;
  font-weight: 600;
}

.saved {
  min-height: 1.5em;
  margin: 0 0 8px;
  text-align: center;
  font-size: 0.875rem;
}

.more {
  margin-top: 8px;
}
</style>
