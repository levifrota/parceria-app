export const THEMES = [
  { value: 'neutro', label: 'Neutro', swatch: '#9cc6ae' },
  { value: 'rosa', label: 'Rosa', swatch: '#eba3b5' },
  { value: 'azul', label: 'Azul', swatch: '#9cc4ea' },
  { value: 'lavanda', label: 'Lavanda', swatch: '#c2b2eb' },
]

export const BABY_SEX_OPTIONS = [
  { value: 'girl', label: 'Menina' },
  { value: 'boy', label: 'Menino' },
  { value: 'unknown', label: 'Ainda não sei' },
  { value: 'private', label: 'Prefiro não dizer' },
]

export const BABY_COUNT_OPTIONS = [
  { value: 1, label: 'Um bebê' },
  { value: 2, label: 'Gêmeos (2 bebês)' },
  { value: 3, label: 'Trigêmeos (3 bebês)' },
  { value: 4, label: 'Quadrigêmeos (4 bebês)' },
]

export const ROLE_LABELS = { papai: 'Papai', mamae: 'Mamãe', parceria: 'Parceria' }

export const DEFAULT_PROFILE = {
  babyName: '',
  gestanteName: '',
  partnerName: '',
  userRole: 'parceria',
  babyCount: 1,
  babySexes: ['unknown'],
  theme: 'neutro',
  colorMode: 'auto',
  namesConfirmed: true,
}

// Ajusta a lista de sexos ao número de bebês, mantendo o que já foi escolhido
export const resizeSexes = (sexes, count) =>
  Array.from({ length: count }, (_, i) => sexes[i] ?? 'unknown')

// Os sexos só sugerem uma paleta; quem decide é o usuário.
export const suggestTheme = (babySexes) => {
  const sexes = [].concat(babySexes)
  if (sexes.every((s) => s === 'girl')) return 'rosa'
  if (sexes.every((s) => s === 'boy')) return 'azul'
  if (sexes.every((s) => s === 'girl' || s === 'boy')) return 'lavanda'
  return 'neutro'
}

const str = (v) => (typeof v === 'string' ? v : '')

// Perfis antigos guardavam parent1Name (parceria) e parent2Name (gestante) sem rótulo claro.
export const normalizeProfile = (raw) => {
  const src = raw ?? {}
  const isLegacy =
    src.gestanteName === undefined &&
    src.partnerName === undefined &&
    (src.parent1Name || src.parent2Name)

  const babyCount = BABY_COUNT_OPTIONS.some((o) => o.value === Number(src.babyCount))
    ? Number(src.babyCount)
    : 1
  // Perfis antigos tinham um único babySex
  const rawSexes = Array.isArray(src.babySexes) ? src.babySexes : [src.babySex]
  const validSexes = rawSexes.map((s) =>
    BABY_SEX_OPTIONS.some((o) => o.value === s) ? s : 'unknown',
  )

  const profile = {
    ...DEFAULT_PROFILE,
    babyName: str(src.babyName),
    gestanteName: str(isLegacy ? src.parent2Name : src.gestanteName),
    partnerName: str(isLegacy ? src.parent1Name : src.partnerName),
    userRole: src.userRole in ROLE_LABELS ? src.userRole : DEFAULT_PROFILE.userRole,
    babyCount,
    babySexes: resizeSexes(validSexes, babyCount),
    theme: THEMES.some((t) => t.value === src.theme) ? src.theme : DEFAULT_PROFILE.theme,
    colorMode: ['auto', 'light', 'dark'].includes(src.colorMode)
      ? src.colorMode
      : DEFAULT_PROFILE.colorMode,
    namesConfirmed: isLegacy ? false : src.namesConfirmed !== false,
  }
  return profile
}

const escapeHtml = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )

const placeholder = (names) => new RegExp(`\\{\\{\\s*(?:${names.join('|')})\\s*\\}\\}`, 'gi')

// {{gestante}} é sempre a pessoa gestante; {{parceria}} (ou parceiro/parceira) é quem acompanha.
export const resolvePlaceholders = (html, profile) => {
  if (!html) return ''
  const p = normalizeProfile(profile)
  return html
    .replace(placeholder(['gestante']), escapeHtml(p.gestanteName) || 'você')
    .replace(
      placeholder(['parceria', 'parceiro', 'parceira']),
      escapeHtml(p.partnerName) || 'sua parceria',
    )
    .replace(
      placeholder(['bebe', 'bebê']),
      escapeHtml(p.babyName) || (p.babyCount > 1 ? 'seus bebês' : 'seu bebê'),
    )
}
