/* Smoke test for auth / coins / storage logic (run with node) */
const mkStore = () => {
  const store = new Map()
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  }
}
globalThis.localStorage = mkStore()
globalThis.sessionStorage = mkStore()

const { seedDemoUsers, getUsers, getUserByUid, saveSession, loadSessionUid, clearSession, pushNotif, getNotifs, unreadCount } =
  await import('../src/lib/storage.js')
const { dailyRewardInfo } = await import('../src/lib/coins.js')

let failures = 0
const check = (name, cond) => {
  if (cond) console.log(`  ✓ ${name}`)
  else {
    failures++
    console.log(`  ✗ ${name}`)
  }
}

console.log('seeding demo users...')
const seeded = seedDemoUsers()
check('6 demo users seeded', seeded.length === 6)
check('demo.alex exists', getUsers().some((u) => u.username === 'demo.alex'))

console.log('sessions...')
saveSession(seeded[0].uid, true)
check('session saved (remember)', loadSessionUid() === seeded[0].uid)
clearSession()
check('session cleared', loadSessionUid() === null)
saveSession(seeded[0].uid, false)
check('session saved (no remember)', loadSessionUid() === seeded[0].uid)
clearSession()

console.log('notifications...')
pushNotif(seeded[0].uid, { type: 'friend', text: 'test request', fromUid: 'MP-XYZ' })
check('notification pushed', getNotifs(seeded[0].uid).length === 1)
check('unread count = 1', unreadCount(seeded[0].uid) === 1)

console.log('daily reward...')
const fresh = { lastDaily: '', dailyStreak: 0 }
const info = dailyRewardInfo(fresh)
check('daily available for new user', info.available === true)
check('first day streak = 1, amount 50', info.streak === 1 && info.amount === 50)

if (failures) {
  console.log(`\n${failures} failure(s)`)
  process.exit(1)
} else {
  console.log('\nAll auth/coins/storage checks passed')
}
