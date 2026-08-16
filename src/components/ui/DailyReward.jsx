import { useState } from 'react'
import { Coins, Gift } from 'lucide-react'
import { useAuth } from '../../lib/auth'
import { dailyRewardInfo } from '../../lib/coins'
import { sound } from '../../lib/sound'
import { LogoMark } from './Logo'

export default function DailyReward() {
  const { user, updateUser } = useAuth()
  const [open, setOpen] = useState(false)

  if (!user) return null
  const info = dailyRewardInfo(user)
  if (!info.available) return null

  const claim = () => {
    updateUser((u) => ({
      coins: u.coins + info.amount,
      dailyStreak: info.streak,
      lastDaily: new Date().toDateString(),
    }))
    sound.win()
    setOpen(false)
  }

  return (
    <>
      <button
        onClick={() => {
          setOpen(true)
          sound.notify()
        }}
        className="relative p-2.5 rounded-xl text-white/70 hover:text-yellow hover:bg-white/8 transition-all animate-bounce-soft"
        aria-label="Daily reward available"
        title="Daily reward available!"
      >
        <Gift size={19} className="text-yellow" />
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-pink animate-pulse" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-sm glass-strong rounded-3xl p-8 text-center animate-pop-in">
            <LogoMark size={52} className="mx-auto" />
            <h2 className="mt-4 font-display font-bold text-2xl">Daily reward!</h2>
            <p className="mt-1 text-sm text-white/55">
              Day {info.streak} streak — come back tomorrow for even more!
            </p>
            <div className="mt-6 glass rounded-2xl p-6">
              <Coins size={40} className="mx-auto text-yellow" />
              <p className="mt-2 font-display font-bold text-4xl text-yellow">+{info.amount}</p>
              <p className="text-xs text-white/45 uppercase tracking-wider mt-1">coins</p>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/45">
              {[50, 75, 100, 150, 200].map((amt, i) => (
                <span
                  key={amt}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${
                    i + 1 === info.streak ? 'bg-gradient-to-br from-purple to-electric text-white' : 'bg-white/8 text-white/35'
                  }`}
                >
                  {i + 1}
                </span>
              ))}
            </div>
            <button
              onClick={claim}
              className="mt-6 w-full btn-gradient text-white rounded-2xl py-3.5 font-display font-semibold glow-purple hover:btn-gradient-hover"
            >
              Claim reward
            </button>
          </div>
        </div>
      )}
    </>
  )
}
