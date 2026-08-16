export const LEVELS = [
  { id: 1, name: 'Beginner', minXp: 0 },
  { id: 2, name: 'Explorer', minXp: 1000 },
  { id: 3, name: 'Smart Player', minXp: 3000 },
  { id: 4, name: 'Quiz Master', minXp: 7000 },
  { id: 5, name: 'Mind Champion', minXp: 15000 },
]

export const levelForXp = (xp) => {
  let level = LEVELS[0]
  for (const l of LEVELS) {
    if (xp >= l.minXp) level = l
  }
  return level
}

export const xpProgress = (xp) => {
  const level = levelForXp(xp)
  const next = LEVELS.find((l) => l.minXp > xp)
  if (!next) return { level, progress: 1, next }
  const span = next.minXp - level.minXp
  return { level, progress: Math.min(1, (xp - level.minXp) / span), next }
}
