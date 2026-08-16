import { LEVELS } from '../data/levels.js'

export const STARTING_COINS = 200
export const GAME_COINS = 50
export const HINT_COST = 50
export const WIN_BONUS = 100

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
  if (!next) return { level, progress: 1, next: null }
  const span = next.minXp - level.minXp
  return { level, progress: Math.min(1, (xp - level.minXp) / span), next }
}

/* ── daily rewards ──────────────────────────────── */

export function dailyRewardAmount(streak) {
  // streak: 1 -> 50, 2 -> 75, 3 -> 100, 4 -> 150, 5+ -> 200
  const table = [0, 50, 75, 100, 150, 200]
  return table[Math.min(streak, 5)]
}

export function dailyRewardInfo(user) {
  const today = new Date().toDateString()
  if (!user) return { available: false, streak: 1, amount: 50, lastClaimed: null }
  const claimedToday = user.lastDaily === today
  const yesterday = new Date(Date.now() - 86400000).toDateString()
  const streak = claimedToday ? user.dailyStreak : user.lastDaily === yesterday ? user.dailyStreak : 0
  const nextStreak = streak + 1
  return {
    available: !claimedToday,
    streak: nextStreak,
    amount: dailyRewardAmount(nextStreak),
    lastClaimed: user.lastDaily,
  }
}
