import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { db } from 'src/services/database'
import { DEFAULT_PROFILE, ROLE_LABELS, normalizeProfile } from 'src/services/profile'

export const usePregnancyStore = defineStore('pregnancy', () => {
  // Contrações concluídas, da mais antiga para a mais recente
  const contractions = ref([])
  // Contração em andamento; vive aqui para sobreviver à troca de página
  const activeContraction = ref(null)
  const favoriteContent = ref([])

  const familyProfile = ref({ ...DEFAULT_PROFILE })

  const sortContractions = () => {
    contractions.value.sort((a, b) => a.timestamp - b.timestamp)
  }

  // Média do intervalo entre o início das últimas 10 contrações
  const contractionFrequency = computed(() => {
    const recent = contractions.value.filter((c) => c.duration !== null).slice(-10)
    if (recent.length < 2) return null

    const intervals = []
    for (let i = 1; i < recent.length; i++) {
      intervals.push(recent[i].timestamp - recent[i - 1].timestamp)
    }
    const avgMin = intervals.reduce((a, b) => a + b, 0) / intervals.length / 60000
    return parseFloat(avgMin.toFixed(1))
  })

  // Favoritos
  const toggleFavorite = (contentId) => {
    const index = favoriteContent.value.indexOf(contentId)
    if (index > -1) {
      favoriteContent.value.splice(index, 1)
    } else {
      favoriteContent.value.push(contentId)
    }
  }

  const isFavorite = (contentId) => favoriteContent.value.includes(contentId)

  // Perfil da família
  const updateFamilyProfile = (patch) => {
    familyProfile.value = normalizeProfile({ ...familyProfile.value, ...patch })
  }

  const isProfileComplete = computed(
    () =>
      familyProfile.value.gestanteName.trim() !== '' &&
      familyProfile.value.partnerName.trim() !== '',
  )

  const needsNamesConfirmation = computed(
    () =>
      !familyProfile.value.namesConfirmed &&
      (familyProfile.value.gestanteName.trim() !== '' ||
        familyProfile.value.partnerName.trim() !== ''),
  )

  const greetingMessage = computed(() => ROLE_LABELS[familyProfile.value.userRole] || 'Olá')

  // ========== PERSISTÊNCIA ==========

  const loadFromDatabase = async () => {
    try {
      const profile = await db.getFamilyProfile()
      if (profile) {
        familyProfile.value = normalizeProfile(profile)
      }

      favoriteContent.value = await db.getFavorites()

      const saved = await db.getContractions()
      contractions.value = saved
      sortContractions()
    } catch (error) {
      console.error('Erro ao carregar dados do banco:', error)
    }
  }

  const saveFamilyProfile = () => db.saveFamilyProfile(familyProfile.value)

  const updateFamilyProfileAndSave = async (patch) => {
    updateFamilyProfile(patch)
    await saveFamilyProfile()
  }

  // Confirma quem é a gestante e quem é a parceria; swap troca os dois nomes
  const confirmNames = async ({ swap = false } = {}) => {
    const { gestanteName, partnerName } = familyProfile.value
    await updateFamilyProfileAndSave(
      swap
        ? { gestanteName: partnerName, partnerName: gestanteName, namesConfirmed: true }
        : { namesConfirmed: true },
    )
  }

  const startContraction = () => {
    if (activeContraction.value) return
    activeContraction.value = { startedAt: Date.now() }
  }

  const insertContraction = async ({ timestamp, duration }) => {
    const id = await db.saveContraction({ timestamp, duration })
    const record = { id: id ?? timestamp, timestamp, duration }
    contractions.value.push(record)
    sortContractions()
    return record
  }

  const stopContraction = async () => {
    const active = activeContraction.value
    if (!active) return null
    activeContraction.value = null
    return insertContraction({
      timestamp: active.startedAt,
      duration: Date.now() - active.startedAt,
    })
  }

  // Retorna os registros removidos para permitir desfazer
  const deleteContractions = async (ids) => {
    const removed = contractions.value.filter((c) => ids.includes(c.id))
    if (!removed.length) return []
    contractions.value = contractions.value.filter((c) => !ids.includes(c.id))
    await db.deleteContractions(removed.map((c) => c.id))
    return removed
  }

  const restoreContractions = async (records) => {
    for (const { timestamp, duration } of records) {
      await insertContraction({ timestamp, duration })
    }
  }

  const clearContractionsAndDatabase = async () => {
    const removed = contractions.value
    contractions.value = []
    await db.clearContractions()
    return removed
  }

  const toggleFavoriteAndSave = async (contentId) => {
    toggleFavorite(contentId)
    await db.toggleFavorite(contentId)
  }

  return {
    contractions,
    activeContraction,
    favoriteContent,
    familyProfile,
    contractionFrequency,
    toggleFavorite,
    isFavorite,
    updateFamilyProfile,
    isProfileComplete,
    needsNamesConfirmation,
    greetingMessage,
    loadFromDatabase,
    saveFamilyProfile,
    updateFamilyProfileAndSave,
    confirmNames,
    startContraction,
    stopContraction,
    deleteContractions,
    restoreContractions,
    clearContractionsAndDatabase,
    toggleFavoriteAndSave,
  }
})
