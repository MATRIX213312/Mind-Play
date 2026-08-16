import { useState } from 'react'
import { UserPlus, UserCheck, Check, X, Gamepad2, Search, Users } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import Button from '../components/ui/Button'
import { useAuth } from '../lib/auth'
import { getUserByUid, getUserByProfileId, upsertUser, pushNotif } from '../lib/storage'
import { sound } from '../lib/sound'

export default function FriendsPage() {
  const { user, updateUser } = useAuth()
  const [idInput, setIdInput] = useState('')
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!user) return null

  const friends = (user.friends || []).map(getUserByUid).filter(Boolean)
  const requestsIn = (user.requestsIn || []).map(getUserByUid).filter(Boolean)

  const filtered = friends.filter(
    (f) =>
      !search ||
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.uid.toLowerCase().includes(search.toLowerCase()),
  )

  const addByProfileId = () => {
    const pid = idInput.trim().toUpperCase()
    setError('')
    setSuccess('')
    if (!pid) {
      setError('Enter a profile ID, e.g. MP-XXXXXX.')
      sound.error()
      return
    }
    const target = getUserByProfileId(pid)
    if (!target) {
      setError('No player found with this ID. Ask them to share their profile ID.')
      sound.error()
      return
    }
    if (target.uid === user.uid) {
      setError('That\'s your own ID!')
      sound.error()
      return
    }
    if (user.friends.includes(target.uid)) {
      setError(`${target.name} is already your friend.`)
      sound.error()
      return
    }
    if ((user.requestsOut || []).includes(target.uid)) {
      setError('Request already sent.')
      sound.error()
      return
    }
    // send request
    updateUser((u) => ({ requestsOut: [...(u.requestsOut || []), target.uid] }))
    upsertUser({ ...target, requestsIn: [...(target.requestsIn || []), user.uid] })
    pushNotif(target.uid, {
      type: 'friend',
      text: `${user.name} sent you a friend request.`,
      fromUid: user.uid,
      fromName: user.name,
      fromColor: user.color,
    })
    setIdInput('')
    setSuccess(`Friend request sent to ${target.name}.`)
    sound.notify()
  }

  const acceptRequest = (friend) => {
    updateUser((u) => ({
      friends: [...u.friends, friend.uid],
      requestsIn: u.requestsIn.filter((id) => id !== friend.uid),
    }))
    upsertUser({
      ...friend,
      friends: [...friend.friends, user.uid],
      requestsOut: (friend.requestsOut || []).filter((id) => id !== user.uid),
    })
    pushNotif(friend.uid, { type: 'friend', text: `${user.name} accepted your friend request.` })
    sound.correct()
  }

  const declineRequest = (friend) => {
    updateUser((u) => ({ requestsIn: u.requestsIn.filter((id) => id !== friend.uid) }))
    upsertUser({ ...friend, requestsOut: (friend.requestsOut || []).filter((id) => id !== user.uid) })
    sound.click()
  }

  const removeFriend = (friend) => {
    updateUser((u) => ({ friends: u.friends.filter((id) => id !== friend.uid) }))
    upsertUser({ ...friend, friends: friend.friends.filter((id) => id !== user.uid) })
    sound.click()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <header className="animate-fade-up">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
          Friends
        </span>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
          Your <span className="text-gradient">squad</span>
        </h1>
        <p className="mt-3 text-white/60 text-lg">Add players by profile ID and invite them to your games.</p>
      </header>

      {/* Your ID */}
      <GlassCard className="mt-8 p-6 flex flex-col sm:flex-row items-center gap-4 animate-fade-up" style={{ animationDelay: '0.05s' }}>
        <span className="text-sm text-white/60">Your profile ID:</span>
        <span className="font-display font-bold text-xl tracking-widest text-gradient select-all">{user.uid}</span>
        <span className="text-xs text-white/35 flex-1">Share this so others can add you as a friend.</span>
      </GlassCard>

      {/* Add by ID */}
      <GlassCard className="mt-4 p-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
        <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
          <UserPlus size={18} className="text-electric" />
          Add friend by ID
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={idInput}
            onChange={(e) => setIdInput(e.target.value)}
            placeholder="MP-XXXXXX"
            className="flex-1 glass rounded-xl px-4 py-3 text-white placeholder-white/35 outline-none focus:border-cyan/50 transition-all duration-300 uppercase tracking-wider"
          />
          <Button onClick={addByProfileId} className="!rounded-xl">
            <UserPlus size={18} />
            Send request
          </Button>
        </div>
        {error && <p className="mt-3 text-sm text-pink">{error}</p>}
        {success && <p className="mt-3 text-sm text-green">{success}</p>}
      </GlassCard>

      {/* Requests */}
      {requestsIn.length > 0 && (
        <div className="mt-6">
          <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
            <UserCheck size={18} className="text-yellow" />
            Friend requests ({requestsIn.length})
          </h3>
          <div className="space-y-2.5">
            {requestsIn.map((f) => (
              <GlassCard key={f.uid} className="p-4 flex items-center gap-3">
                <span className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${f.color} inline-flex items-center justify-center font-bold`}>
                  {f.name[0]}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">{f.name}</p>
                  <p className="text-xs text-white/45">{f.uid}</p>
                </div>
                <Button size="sm" onClick={() => acceptRequest(f)}>
                  <Check size={15} />
                  Accept
                </Button>
                <Button size="sm" variant="secondary" onClick={() => declineRequest(f)}>
                  <X size={15} />
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {/* Friend list */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-bold text-lg flex items-center gap-2">
            <Users size={18} className="text-purple" />
            Friends ({friends.length})
          </h3>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search friends..."
              className="glass rounded-xl pl-9 pr-3 py-2 text-sm text-white placeholder-white/35 outline-none focus:border-cyan/50"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <GlassCard className="p-10 text-center text-white/45">
            <Users size={36} className="mx-auto mb-3 text-white/20" />
            {friends.length === 0
              ? 'No friends yet. Add players by their profile ID above.'
              : 'No friends match your search.'}
          </GlassCard>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map((f) => (
              <GlassCard key={f.uid} className="p-4 flex items-center gap-3">
                <span className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${f.color} inline-flex items-center justify-center font-bold shrink-0`}>
                  {f.name[0]}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{f.name}</p>
                  <p className="text-xs text-white/45">{f.uid}</p>
                  <p className="text-[11px] text-white/35">{f.games} games · {f.wins} wins</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Button size="sm" variant="secondary" onClick={() => pushNotif(f.uid, {
                    type: 'invite',
                    text: `${user.name} invites you to play! Open MindPlay and join a game.`,
                    fromUid: user.uid,
                  })}>
                    <Gamepad2 size={14} />
                    Invite
                  </Button>
                  <button
                    onClick={() => removeFriend(f)}
                    className="text-[11px] text-white/35 hover:text-pink transition-colors text-right"
                  >
                    Remove
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
