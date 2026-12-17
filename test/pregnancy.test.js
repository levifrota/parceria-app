import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

let nextId
const dbMock = {
  saveContraction: vi.fn(async () => nextId++),
  deleteContractions: vi.fn(async () => {}),
  clearContractions: vi.fn(async () => {}),
  saveFamilyProfile: vi.fn(async () => {}),
}
vi.mock('src/services/database', () => ({ db: dbMock }))

const { usePregnancyStore } = await import('src/stores/pregnancy')

const MIN = 60000

describe('contrações', () => {
  let store

  beforeEach(() => {
    nextId = 1
    vi.clearAllMocks()
    setActivePinia(createPinia())
    store = usePregnancyStore()
  })

  it('guarda a contração só ao finalizar, com o id do banco', async () => {
    store.startContraction()
    expect(store.activeContraction).not.toBeNull()
    expect(store.contractions).toHaveLength(0)

    const record = await store.stopContraction()
    expect(record.id).toBe(1)
    expect(store.contractions).toHaveLength(1)
    expect(store.activeContraction).toBeNull()
  })

  it('ignora um segundo toque em finalizar', async () => {
    store.startContraction()
    await Promise.all([store.stopContraction(), store.stopContraction()])
    expect(store.contractions).toHaveLength(1)
  })

  it('exclui uma ou várias contrações e devolve as removidas', async () => {
    store.contractions = [
      { id: 1, timestamp: 1000, duration: 30000 },
      { id: 2, timestamp: 2000, duration: 30000 },
      { id: 3, timestamp: 3000, duration: 30000 },
    ]
    const removed = await store.deleteContractions([1, 3])
    expect(removed.map((c) => c.id)).toEqual([1, 3])
    expect(store.contractions.map((c) => c.id)).toEqual([2])
    expect(dbMock.deleteContractions).toHaveBeenCalledWith([1, 3])
  })

  it('restaura contrações removidas na ordem cronológica', async () => {
    store.contractions = [{ id: 2, timestamp: 2000, duration: 30000 }]
    await store.restoreContractions([{ id: 1, timestamp: 1000, duration: 30000 }])
    expect(store.contractions.map((c) => c.timestamp)).toEqual([1000, 2000])
  })

  it('recalcula a frequência depois de excluir', async () => {
    store.contractions = [
      { id: 1, timestamp: 0, duration: 30000 },
      { id: 2, timestamp: 5 * MIN, duration: 30000 },
      { id: 3, timestamp: 7 * MIN, duration: 30000 },
    ]
    expect(store.contractionFrequency).toBe(3.5)
    await store.deleteContractions([2])
    expect(store.contractionFrequency).toBe(7)
  })
})

describe('nomes do perfil', () => {
  it('troca gestante e parceria ao confirmar com swap', async () => {
    setActivePinia(createPinia())
    const store = usePregnancyStore()
    store.updateFamilyProfile({ gestanteName: 'Ana', partnerName: 'Bruno', namesConfirmed: false })
    expect(store.needsNamesConfirmation).toBe(true)

    await store.confirmNames({ swap: true })
    expect(store.familyProfile).toMatchObject({
      gestanteName: 'Bruno',
      partnerName: 'Ana',
      namesConfirmed: true,
    })
    expect(store.needsNamesConfirmation).toBe(false)
  })
})
