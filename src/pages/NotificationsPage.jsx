import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, UserPlus, Gamepad2, Check, X, Coins } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import Button from '../components/ui/Button'
import { useAuth } from '../lib/auth'
import { getNotifs, markNotifsRead, getUserByUid, upsertUser, pushNotif } from '../lib/storage'
import { sound } from '../lib/sound'

export default function NotificationsPage() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const [now, setNow] = useState(() => Date.now())
  const [tick, setTick] = useState(0)

  // mark as read once when the page opens
  useEffect(() => {
    if (!user) return
    markNotifsRead(user.uid)
  }, [user])

  // refresh timestamps + list periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now())
      setTick((t) => t + 1)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const notifs = useMemo(() => (user ? getNotifs(user.uid) : []), [user, tick, now])

  if (!user) return null

  const acceptRequest = (n) => {
    const friend = getUserByUid(n.fromUid)
    if (!friend) return
    updateUser((u) => ({
      friends: [...u.friends, friend.uid],
      requestsIn: (u.requestsIn || []).filter((id) => id !== friend.uid),
    }))
    upsertUser({
      ...friend,
      friends: [...friend.friends, user.uid],
      requestsOut: (friend.requestsOut || []).filter((id) => id !== user.uid),
    })
    pushNotif(friend.uid, { type: 'friend', text: `${user.name} accepted your friend request.` })
    sound.correct()
    setTick((t) => t + 1)
  }

  const declineRequest = (n) => {
    const friend = getUserByUid(n.fromUid)
    if (friend) {
      updateUser((u) => ({ requestsIn: (u.requestsIn || []).filter((id) => id !== friend.uid) }))
      upsertUser({ ...friend, requestsOut: (friend.requestsOut || []).filter((id) => id !== user.uid) })
    }
    sound.click()
    setTick((t) => t + 1)
  }

  const timeAgo = (t) => {
    const diff = now - t
    if (diff < 60000) return 'just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return `${Math.floor(diff / 86400000)}d ago`
  }

  const iconFor = (type) =>
    type === 'friend' ? (
      <UserPlus size={17} className="text-cyan" />
    ) : type === 'invite' ? (
      <Gamepad2 size={17} className="text-purple" />
    ) : (
      <Coins size={17} className="text-yellow" />
    )

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <header className="animate-fade-up">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
          Inbox
        </span>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
          <span className="text-gradient">Notifications</span>
        </h1>
      </header>

      {notifs.length === 0 ? (
        <GlassCard className="mt-8 p-12 text-center">
          <Bell size={40} className="mx-auto text-white/20 mb-3" />
          <p className="text-white/45">No notifications yet. Play games and add friends to see activity here.</p>
        </GlassCard>
      ) : (
        <div className="mt-8 space-y-2.5">
          {notifs.map((n) => (
            <GlassCard key={n.id} className="p-4 flex items-center gap-4">
              <span className="w-10 h-10 rounded-2xl bg-white/8 flex items-center justify-center shrink-0">
                {iconFor(n.type)}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white/85">{n.text}</p>
                <p className="text-xs text-white/40 mt-0.5">{timeAgo(n.time)}</p>
              </div>
              {n.type === 'friend' && !user.friends?.includes(n.fromUid) && (
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" onClick={() => acceptRequest(n)}>
                    <Check size={14} />
                    Accept
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => declineRequest(n)}>
                    <X size={14} />
                  </Button>
                </div>
              )}
              {n.type === 'invite' && n.pin && (
                <Button size="sm" onClick={() => navigate(`/game?pin=${n.pin}`)}>
                  <Gamepad2 size={14} />
                  Join
                </Button>
              )}
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  )
}
