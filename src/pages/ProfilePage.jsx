import { useState } from 'react'
import { Trophy, Target, TrendingUp, Gamepad2, Crown, Star, Zap, Award, Coins, Copy, Check, UserPlus } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import Button from '../components/ui/Button'
import { useAuth } from '../lib/auth'
import { xpProgress } from '../lib/coins'
import { CATEGORIES } from '../data/categories'
import { sound } from '../lib/sound'

const STAT_CARDS = [
  { label: 'Total Games', key: 'games', icon: Gamepad2, color: 'text-electric' },
  { label: 'Wins', key: 'wins', icon: Trophy, color: 'text-yellow' },
  { label: 'Average Score', key: 'avgScore', icon: TrendingUp, color: 'text-green', format: (v) => v.toLocaleString() },
  { label: 'Win Rate', key: 'winRate', icon: Target, color: 'text-pink' },
]

const RECENT_GAMES = [
  { quiz: 'Space Odyssey', result: 'Won', score: '+2,150', rank: '#1', color: 'text-green' },
  { quiz: 'Math Sprint', result: '2nd place', score: '+1,480', rank: '#2', color: 'text-cyan' },
  { quiz: 'JavaScript Journey', result: 'Won', score: '+2,600', rank: '#1', color: 'text-green' },
]

export default function ProfilePage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [copied, setCopied] = useState(false)

  if (!user) return null

  const { level, progress, next } = xpProgress(user.xp)
  const winRate = user.games > 0 ? Math.round((user.wins / user.games) * 100) : 0
  const favCategories = ['science', 'programming', 'games']

  const stats = STAT_CARDS.map((s) => ({
    ...s,
    value: s.key === 'winRate' ? `${winRate}%` : s.format ? s.format(user[s.key] || 0) : String(user[s.key] || 0),
  }))

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(user.uid)
      setCopied(true)
      sound.coin()
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      {/* Header card */}
      <GlassCard className="p-6 md:p-8 animate-fade-up overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple/15 via-electric/10 to-cyan/15 opacity-70" />
        <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <div className="relative shrink-0">
            <span
              className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${user.color} inline-flex items-center justify-center font-display font-bold text-4xl glow-purple`}
            >
              {user.name[0]}
            </span>
            <span className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-gradient-to-br from-yellow to-pink border-2 border-navy inline-flex items-center justify-center text-xs">
              <Star size={15} className="fill-navy text-navy" />
            </span>
          </div>

          {/* Identity */}
          <div className="flex-1 text-center sm:text-left">
            <h1 className="font-display font-bold text-3xl md:text-4xl">
              {user.name}
              <span className="ml-2 inline-flex items-center gap-1 align-middle text-xs font-semibold uppercase tracking-wider text-yellow bg-yellow/10 border border-yellow/30 rounded-full px-3 py-1">
                <Crown size={13} />
                Level {level.id} — {level.name}
              </span>
            </h1>
            <p className="mt-1 text-white/50">@{user.username}</p>

            {/* Profile ID */}
            <div className="mt-3 inline-flex items-center gap-2 glass rounded-xl px-3 py-2">
              <span className="text-xs text-white/45 font-medium">ID:</span>
              <span className="font-display font-bold tracking-widest text-cyan text-sm select-all">{user.uid}</span>
              <button onClick={copyId} className="text-white/50 hover:text-white transition-colors" aria-label="Copy ID">
                {copied ? <Check size={14} className="text-green" /> : <Copy size={14} />}
              </button>
            </div>

            <p className="mt-3 inline-flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 text-white/60">
                <Zap size={15} className="text-yellow" />
                <span className="font-bold text-yellow">{user.xp.toLocaleString()} XP</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-white/60">
                <Coins size={15} className="text-yellow" />
                <span className="font-bold text-yellow">{user.coins.toLocaleString()} coins</span>
              </span>
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-2">
            <Button to="/friends" variant="secondary" size="sm">
              <UserPlus size={15} />
              Friends
            </Button>
          </div>
        </div>

        {/* XP bar */}
        <div className="relative mt-8">
          <div className="flex justify-between text-xs font-semibold text-white/45 mb-2">
            <span>Level {level.id} · {level.name}</span>
            <span>
              {user.xp.toLocaleString()} / {next ? next.minXp.toLocaleString() : 'MAX'} XP
            </span>
          </div>
          <div className="h-4 rounded-full bg-white/8 overflow-hidden border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple via-electric to-cyan transition-all duration-1000 relative"
              style={{ width: `${Math.min(100, progress * 100)}%` }}
            >
              <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.35)_50%,transparent_75%)] bg-[length:200%_100%] animate-gradient-x" />
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <GlassCard
            key={s.label}
            className="p-5 flex items-center gap-4 animate-fade-up"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <span className={`w-11 h-11 rounded-2xl bg-white/6 flex items-center justify-center ${s.color}`}>
              <s.icon size={21} />
            </span>
            <div>
              <p className="font-display font-bold text-2xl">{s.value}</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">{s.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-10 flex gap-2">
        {['overview', 'activity'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab
                ? 'bg-gradient-to-r from-purple to-electric text-white'
                : 'glass text-white/55 hover:text-white'
            }`}
          >
            {tab === 'overview' ? 'Overview' : 'Recent Activity'}
          </button>
        ))}
      </div>

      {activeTab === 'overview' ? (
        <div className="mt-6 grid md:grid-cols-2 gap-5">
          <GlassCard className="p-6 animate-fade-up">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Award size={18} className="text-purple" />
              Favorite Categories
            </h3>
            <div className="space-y-3">
              {favCategories.map((id) => {
                const cat = CATEGORIES.find((c) => c.id === id)
                return (
                  <div key={id} className="flex items-center justify-between glass rounded-2xl px-4 py-3">
                    <span className="flex items-center gap-3 font-medium">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${cat.color}22`, color: cat.color }}
                      >
                        <Star size={15} className="fill-current" />
                      </span>
                      {cat.name}
                    </span>
                    <span className="text-xs text-white/45">Top pick</span>
                  </div>
                )
              })}
            </div>
          </GlassCard>

          <GlassCard className="p-6 animate-fade-up" style={{ animationDelay: '0.08s' }}>
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Zap size={18} className="text-yellow" />
              Achievements
            </h3>
            <div className="flex items-center justify-between glass rounded-2xl px-4 py-4 mb-3">
              <span className="flex items-center gap-3 font-medium">
                <span className="text-2xl">🔥</span>
                Day streak
              </span>
              <span className="font-display font-bold text-xl text-yellow">{user.dailyStreak || 0} days</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { emoji: '🏆', label: 'First Win' },
                { emoji: '🚀', label: 'Level 3' },
                { emoji: '🧠', label: 'Quiz Master' },
                { emoji: '💯', label: '100% Game' },
                { emoji: '⚡', label: 'Speed Star' },
                { emoji: '👑', label: 'Champion' },
              ].map((b) => (
                <div
                  key={b.label}
                  className="glass rounded-2xl py-3 text-center transition-all duration-300 hover:scale-105 hover:bg-white/10 cursor-pointer"
                >
                  <span className="text-2xl block">{b.emoji}</span>
                  <span className="text-[10px] text-white/50 font-medium mt-1 block">{b.label}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {RECENT_GAMES.map((g, i) => (
            <GlassCard
              key={g.quiz}
              className="flex items-center gap-4 px-5 py-4 animate-fade-up"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <span className="font-display font-bold text-sm text-white/35">{g.rank}</span>
              <div className="flex-1">
                <p className="font-semibold">{g.quiz}</p>
                <p className="text-xs text-white/45">Today · 14:32</p>
              </div>
              <span className={`text-sm font-bold ${g.color}`}>{g.result}</span>
              <span className="font-display font-bold text-sm text-green">{g.score}</span>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  )
}
