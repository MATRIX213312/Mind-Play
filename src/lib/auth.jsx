import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  getUserByUid,
  getUserByUsername,
  getUserByProfileId,
  upsertUser,
  saveSession,
  loadSessionUid,
  clearSession,
  seedDemoUsers,
} from './storage'
import { STARTING_COINS } from './coins'

const AuthContext = createContext(null)

function newUser({ name, username, password }) {
  return {
    uid: `MP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    name,
    username,
    password,
    xp: 0,
    coins: STARTING_COINS,
    games: 0,
    wins: 0,
    avgScore: 0,
    color: 'from-[#8B32FF] to-[#16D9FF]',
    createdAt: Date.now(),
    dailyStreak: 0,
    lastDaily: '',
    friends: [],
    requestsIn: [],
    requestsOut: [],
    upgrades: [],
    lastActive: Date.now(),
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    seedDemoUsers()
    const uid = loadSessionUid()
    return uid ? getUserByUid(uid) : null
  })

  const register = useCallback(({ name, username, password }) => {
    const normalized = username.trim().toLowerCase()
    if (!name.trim() || !normalized || !password) {
      return { ok: false, error: 'All fields are required.' }
    }
    if (password.length < 4) {
      return { ok: false, error: 'Password must be at least 4 characters.' }
    }
    if (getUserByUsername(normalized)) {
      return { ok: false, error: 'This username is already taken.' }
    }
    const created = newUser({ name: name.trim(), username: normalized, password })
    upsertUser(created)
    saveSession(created.uid, true)
    setUser(created)
    return { ok: true }
  }, [])

  const login = useCallback(({ username, password, remember }) => {
    const account = getUserByUsername(username)
    if (!account) {
      return { ok: false, error: 'No account found with this username.' }
    }
    if (account.password !== password) {
      return { ok: false, error: 'Incorrect password. Try again.' }
    }
    saveSession(account.uid, remember)
    setUser({ ...account, lastActive: Date.now() })
    upsertUser({ ...account, lastActive: Date.now() })
    return { ok: true }
  }, [])

  const loginByProfileId = useCallback((profileId) => {
    const account = getUserByProfileId(String(profileId).trim().toUpperCase())
    if (!account) return { ok: false, error: 'No player found with this ID.' }
    saveSession(account.uid, true)
    setUser({ ...account, lastActive: Date.now() })
    upsertUser({ ...account, lastActive: Date.now() })
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  const updateUser = useCallback((patch) => {
    setUser((prev) => {
      if (!prev) return prev
      const updated = { ...prev, ...(typeof patch === 'function' ? patch(prev) : patch), lastActive: Date.now() }
      upsertUser(updated)
      return updated
    })
  }, [])

  const value = useMemo(
    () => ({ user, register, login, loginByProfileId, logout, updateUser }),
    [user, register, login, loginByProfileId, logout, updateUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
