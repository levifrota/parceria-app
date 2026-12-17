const pad = (n) => String(n).padStart(2, '0')

// 75000 -> "01:15"
export const formatClock = (ms) => {
  const total = Math.floor(ms / 1000)
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

// 75000 -> "1min 15s"; 45000 -> "45s"
export const formatSpan = (ms) => {
  if (ms === null || ms === undefined) return '—'
  const total = Math.round(ms / 1000)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return mins > 0 ? `${mins}min ${secs}s` : `${secs}s`
}
