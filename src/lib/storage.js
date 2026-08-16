const USERS_KEY = 'mp_users'
const SESSION_KEY = 'mp_session'
const NOTIFS_KEY = 'mp_notifs'

/* ── helpers ─────────────────────────────────────── */

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or unavailable */
  }
}

/* ── profile ID ──────────────────────────────────── */

export function makeProfileId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let id = 'MP-'
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)]
  return id
}

/* ── users ───────────────────────────────────────── */

export const getUsers = () => read(USERS_KEY, [])
export const saveUsers = (users) => write(USERS_KEY, users)

export const getUserByUid = (uid) => getUsers().find((u) => u.uid === uid) || null
export const getUserByUsername = (username) =>
  getUsers().find((u) => u.username.toLowerCase() === String(username).toLowerCase()) || null
export const getUserByProfileId = (pid) => getUsers().find((u) => u.uid === pid) || null

export function upsertUser(updated) {
  const users = getUsers()
  const idx = users.findIndex((u) => u.uid === updated.uid)
  if (idx >= 0) users[idx] = updated
  else users.push(updated)
  saveUsers(users)
  return updated
}

/* ── session (remember me: localStorage vs sessionStorage) ── */

export const saveSession = (uid, remember) => {
  try {
    ;(remember ? localStorage : sessionStorage).setItem(SESSION_KEY, uid)
    if (remember) sessionStorage.removeItem(SESSION_KEY)
    else localStorage.removeItem(SESSION_KEY)
  } catch {
    /* ignore */
  }
}

export const loadSessionUid = () => {
  try {
    return localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY)
  } catch {
    return null
  }
}

export const clearSession = () => {
  try {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
  } catch {
    /* ignore */
  }
}

/* ── notifications ───────────────────────────────── */

export const getNotifs = (uid) => read(`${NOTIFS_KEY}_${uid}`, [])
export const saveNotifs = (uid, notifs) => write(`${NOTIFS_KEY}_${uid}`, notifs)

export function pushNotif(uid, notif) {
  const notifs = getNotifs(uid)
  notifs.unshift({ id: Date.now() + Math.random(), time: Date.now(), read: false, ...notif })
  saveNotifs(uid, notifs.slice(0, 40))
  return notifs
}

export const markNotifsRead = (uid) => {
  const notifs = getNotifs(uid)
  saveNotifs(uid, notifs.map((n) => ({ ...n, read: true })))
}

export const unreadCount = (uid) => getNotifs(uid).filter((n) => !n.read).length

/* ── demo accounts ──────────────────────────────── */

export function seedDemoUsers() {
  const users = getUsers()
  if (users.length > 0) return users
  const demo = [
    { name: 'Alex', username: 'demo.alex', password: 'demo123', xp: 128540, coins: 4500, games: 342, wins: 289, avgScore: 8940, color: 'from-[#FFB52E] to-[#FF4F8B]' },
    { name: 'Max', username: 'demo.max', password: 'demo123', xp: 112830, coins: 3200, games: 318, wins: 254, avgScore: 8710, color: 'from-[#16D9FF] to-[#168CFF]' },
    { name: 'Sarah', username: 'demo.sarah', password: 'demo123', xp: 98410, coins: 2700, games: 287, wins: 221, avgScore: 8450, color: 'from-[#8B32FF] to-[#B832FF]' },
    { name: 'Daniel', username: 'demo.daniel', password: 'demo123', xp: 87650, coins: 2100, games: 264, wins: 190, avgScore: 8120, color: 'from-[#16D9A0] to-[#16D9FF]' },
    { name: 'Mia', username: 'demo.mia', password: 'demo123', xp: 78200, coins: 1800, games: 241, wins: 172, avgScore: 7940, color: 'from-[#FF4F8B] to-[#B832FF]' },
    { name: 'Leo', username: 'demo.leo', password: 'demo123', xp: 65430, coins: 1500, games: 205, wins: 138, avgScore: 7660, color: 'from-[#168CFF] to-[#16D9FF]' },
  ]
  const seeded = demo.map((d, i) => ({
    uid: `MP-DEMO${String(i + 1).padStart(2, '0')}`,
    ...d,
    createdAt: Date.now() - i * 86400000 * 7,
    dailyStreak: 0,
    lastDaily: '',
    friends: [],
    requestsIn: [],
    requestsOut: [],
    upgrades: [],
    lastActive: Date.now() - i * 3600000,
  }))
  saveUsers(seeded)
  return seeded
}
