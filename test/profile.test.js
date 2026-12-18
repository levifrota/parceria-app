import { describe, it, expect } from 'vitest'
import {
  normalizeProfile,
  resolvePlaceholders,
  resizeSexes,
  suggestTheme,
} from 'src/services/profile'

describe('normalizeProfile', () => {
  it('migra perfil antigo: parent2 vira gestante, parent1 vira parceria, e pede confirmação', () => {
    const p = normalizeProfile({ parent1Name: 'Bruno', parent2Name: 'Ana', userRole: 'papai' })
    expect(p.gestanteName).toBe('Ana')
    expect(p.partnerName).toBe('Bruno')
    expect(p.namesConfirmed).toBe(false)
  })

  it('não trata perfil novo como antigo', () => {
    const p = normalizeProfile({ gestanteName: 'Ana', partnerName: 'Bruno' })
    expect(p.gestanteName).toBe('Ana')
    expect(p.partnerName).toBe('Bruno')
    expect(p.namesConfirmed).toBe(true)
  })

  it('usa padrões para valores inválidos', () => {
    const p = normalizeProfile({
      theme: 'verde',
      babySexes: ['x'],
      babyCount: 9,
      colorMode: 'y',
      userRole: 'z',
    })
    expect(p).toMatchObject({
      theme: 'neutro',
      babyCount: 1,
      babySexes: ['unknown'],
      colorMode: 'auto',
      userRole: 'parceria',
    })
  })

  it('converte o babySex antigo na lista de sexos', () => {
    expect(normalizeProfile({ babySex: 'girl' }).babySexes).toEqual(['girl'])
  })

  it('ajusta a lista de sexos ao número de bebês', () => {
    const p = normalizeProfile({ babyCount: 3, babySexes: ['girl', 'boy'] })
    expect(p.babySexes).toEqual(['girl', 'boy', 'unknown'])
    expect(normalizeProfile({ babyCount: 2, babySexes: ['girl', 'boy', 'boy'] }).babySexes).toEqual(
      ['girl', 'boy'],
    )
  })
})

describe('resizeSexes', () => {
  it('mantém os já escolhidos ao aumentar e corta ao diminuir', () => {
    expect(resizeSexes(['girl'], 3)).toEqual(['girl', 'unknown', 'unknown'])
    expect(resizeSexes(['girl', 'boy', 'boy'], 2)).toEqual(['girl', 'boy'])
  })
})

describe('resolvePlaceholders', () => {
  const profile = { gestanteName: 'Ana', partnerName: 'Bruno', babyName: 'Lia' }

  it('coloca cada nome no lugar certo', () => {
    const out = resolvePlaceholders('{{gestante}} e {{parceria}} esperam {{bebe}}', profile)
    expect(out).toBe('Ana e Bruno esperam Lia')
  })

  it('aceita apelidos, espaços e maiúsculas', () => {
    expect(resolvePlaceholders('{{ Parceiro }} / {{parceira}}', profile)).toBe('Bruno / Bruno')
  })

  it('usa texto neutro quando o nome falta', () => {
    expect(resolvePlaceholders('{{gestante}} {{parceria}} {{bebe}}', {})).toBe(
      'você sua parceria seu bebê',
    )
  })

  it('fala no plural quando há mais de um bebê sem nome', () => {
    expect(resolvePlaceholders('{{bebe}}', { babyCount: 2 })).toBe('seus bebês')
  })

  it('escapa HTML digitado nos nomes', () => {
    const out = resolvePlaceholders('{{gestante}}', {
      gestanteName: '<img src=x onerror=alert(1)>',
    })
    expect(out).not.toContain('<img')
  })
})

describe('suggestTheme', () => {
  it('sugere rosa/azul e cai em neutro nos demais casos', () => {
    expect(suggestTheme(['girl'])).toBe('rosa')
    expect(suggestTheme(['boy'])).toBe('azul')
    expect(suggestTheme(['unknown'])).toBe('neutro')
    expect(suggestTheme(['private'])).toBe('neutro')
  })

  it('para gêmeos: iguais seguem a cor, mistos viram lavanda, indefinidos ficam neutros', () => {
    expect(suggestTheme(['girl', 'girl'])).toBe('rosa')
    expect(suggestTheme(['boy', 'boy', 'boy'])).toBe('azul')
    expect(suggestTheme(['girl', 'boy'])).toBe('lavanda')
    expect(suggestTheme(['girl', 'unknown'])).toBe('neutro')
  })
})
