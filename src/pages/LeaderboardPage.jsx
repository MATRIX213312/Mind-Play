import { useEffect, useMemo, useState } from 'react'
import { Trophy, Crown, Medal, Swords, Wifi, User as UserIcon } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import { useAuth } from '../lib/auth'
import { getUsers } from '../lib/storage'
import { levelForXp } from '../lib/coins'

const PERIODS = ['Today', 'This Week', 'This Month', 'All Time']

const MEDALS = [
  { icon: Crown, color: 'text-yellow', ring: 'border-yellow/50' },
  { icon: Medal, color: 'text-white/70', ring: 'border-white/40' },
  { icon: Medal, color: 'text-[#cd7f32]', ring: 'border-[#cd7f32]/50' },
]

function isOnline(u, now) {
  return now - (u.lastActive || 0) < 5 * 60 * 1000
}

export default function LeaderboardPage() {
  const { user } = useAuth()
  const [period, setPeriod] = useState('All Time')
  const [now, setNow] = useState(() => Date.now())

  // live refresh every 5s — leaderboard updates in real time
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 5000)
    return () => clearInterval(interval)
  }, [])

  const players = useMemo(() => {
    const users = getUsers()
    const todayStart = new Date(now).setHours(0, 0, 0, 0)
    const cutoff =
      period === 'Today'
        ? todayStart
        : period === 'This Week'
          ? now - 7 * 86400000
          : period === 'This Month'
            ? now - 30 * 86400000
            : 0
    return users
      .filter((u) => u.createdAt >= cutoff)
      .sort((a, b) => b.xp - a.xp)
      .map((u, i) => ({ ...u, rank: i + 1 }))
  }, [period, now])

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <header className="text-center animate-fade-up">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
          Rankings
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-cyan" />
        </span>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
          Global <span className="text-gradient">Leaderboard</span>
        </h1>
        <p className="mt-3 text-white/60 max-w-lg mx-auto">
          Real players, real scores — updated live as games are played.
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-green bg-green/10 border border-green/25 rounded-full px-3 py-1.5">
          <Wifi size={13} className="animate-pulse" />
          Live — {players.filter((p) => isOnline(p, now)).length} players online
        </span>
      </header>

      {/* Period filter */}
      <div className="mt-8 flex justify-center">
        <div className="glass rounded-2xl p-1.5 flex gap-1 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {PERIODS.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                period === p
                  ? 'bg-gradient-to-r from-purple to-electric text-white'
                  : 'text-white/55 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {players.length === 0 ? (
        <GlassCard className="mt-8 p-12 text-center">
          <UserIcon size={40} className="mx-auto text-white/20 mb-3" />
          <p className="text-white/45">No players yet in this period. Be the first!</p>
        </GlassCard>
      ) : (
        <>
          {/* Podium (top 3) */}
          <div className="mt-10 hidden md:grid grid-cols-3 gap-5 max-w-3xl mx-auto items-end animate-fade-up" style={{ animationDelay: '0.15s' }}>
            {[1, 0, 2].map((idx) => {
              const p = players[idx]
              if (!p) return null
              const medal = MEDALS[idx]
              const height = idx === 0 ? 'h-44' : idx === 1 ? 'h-32' : 'h-24'
              const online = isOnline(p, now)
              return (
                <div key={p.uid} className="text-center">
                  <div className="relative inline-block mb-3">
                    <span
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} inline-flex items-center justify-center font-display font-bold text-2xl border-2 ${medal.ring} ${idx === 0 ? 'animate-bounce-soft' : ''}`}
                    >
                      {p.name[0]}
                    </span>
                    {online && (
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green border-2 border-navy" />
                    )}
                    <span className={`absolute -top-3 left-1/2 -translate-x-1/2 ${medal.color}`}>
                      <medal.icon size={22} />
                    </span>
                  </div>
                  <p className="font-display font-bold text-lg">{p.name}</p>
                  <p className="text-xs text-white/45">{p.xp.toLocaleString()} XP</p>
                  <div
                    className={`mt-2 mx-auto w-24 rounded-t-xl bg-gradient-to-b ${p.color} opacity-80 ${height} flex items-start justify-center pt-2`}
                  >
                    <span className="font-display font-bold text-2xl text-white/90">{idx + 1}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Table */}
          <GlassCard className="mt-8 overflow-hidden animate-fade-up" style={{ animationDelay: '0.2s' }} hover={false}>
            <div className="hidden md:grid grid-cols-[64px_1fr_120px_100px_100px_130px] gap-4 px-6 py-4 border-b border-white/8 text-xs font-semibold uppercase tracking-wider text-white/40">
              <span>Rank</span>
              <span>Player</span>
              <span>Level</span>
              <span>Games</span>
              <span>Wins</span>
              <span className="text-right">XP</span>
            </div>

            {players.map((p, i) => {
              const medal = i < 3 ? MEDALS[i] : null
              const level = levelForXp(p.xp)
              const online = isOnline(p, now)
              const isYou = user && p.uid === user.uid
              return (
                <div
                  key={p.uid}
                  className={`grid grid-cols-[52px_1fr] md:grid-cols-[64px_1fr_120px_100px_100px_130px] gap-3 md:gap-4 items-center px-4 md:px-6 py-3.5 transition-all duration-200 ${
                    isYou ? 'bg-cyan/8' : 'hover:bg-white/5'
                  }`}
                >
                  <span className="font-display font-bold text-lg text-center">
                    {medal ? (
                      <span className={medal.color}>
                        <medal.icon size={22} className="inline" />
                      </span>
                    ) : (
                      <span className="text-white/35">{i + 1}</span>
                    )}
                  </span>

                  <div className="flex items-center gap-3 min-w-0">
                    <span className="relative shrink-0">
                      <span
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} inline-flex items-center justify-center font-display font-bold border ${i === 0 ? 'border-yellow/50' : 'border-white/10'}`}
                      >
                        {p.name[0]}
                      </span>
                      {online && <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green border-2 border-navy" />}
                    </span>
                    <div className="min-w-0">
                      <p className={`font-semibold truncate ${i === 0 ? 'text-yellow' : ''} ${isYou ? 'text-cyan' : ''}`}>
                        {p.name}
                        {isYou && <span className="ml-2 text-[10px] uppercase tracking-wider text-cyan/70">You</span>}
                      </p>
                      <p className="text-xs text-white/40 truncate">{p.uid}</p>
                    </div>
                  </div>

                  <div className="hidden md:block">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan bg-cyan/10 border border-cyan/30 rounded-full px-2.5 py-1">
                      <Swords size={12} />
                      Lvl {level.id}
                    </span>
                    <p className="text-[10px] text-white/35 mt-0.5">{level.name}</p>
                  </div>

                  <span className="hidden md:block text-white/70 font-medium">{p.games}</span>

                  <span className="hidden md:block">
                    <span className="inline-flex items-center gap-1.5 text-green font-semibold">
                      <Trophy size={13} />
                      {p.wins}
                    </span>
                  </span>

                  <span className={`font-display font-bold text-right ${i === 0 ? 'text-yellow text-lg' : 'text-white/85'}`}>
                    {p.xp.toLocaleString()}
                  </span>

                  <div className="md:hidden col-span-2 flex items-center gap-3 text-xs text-white/45 -mt-1">
                    <span className="text-cyan">Lvl {level.id}</span>
                    <span>{p.games} games</span>
                    <span className="text-green">{p.wins} wins</span>
                  </div>
                </div>
              )
            })}
          </GlassCard>
        </>
      )}

      <p className="mt-6 text-center text-xs text-white/35">
        Only real registered players appear here. Scores update live as you play.
      </p>
    </div>
  )
}
