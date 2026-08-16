import { Coins, Check, Sparkles } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import Button from '../components/ui/Button'
import { useAuth } from '../lib/auth'
import { sound } from '../lib/sound'

const ITEMS = [
  {
    id: 'frame_gold',
    name: 'Gold Frame',
    desc: 'Golden avatar frame on your profile and leaderboard.',
    price: 150,
    emoji: '🖼️',
    color: 'from-yellow to-pink',
  },
  {
    id: 'frame_neon',
    name: 'Neon Frame',
    desc: 'Glowing cyan frame — stand out in every lobby.',
    price: 200,
    emoji: '💠',
    color: 'from-cyan to-electric',
  },
  {
    id: 'title_pro',
    name: 'Pro Title',
    desc: 'Unlock the "Pro Player" title on your profile.',
    price: 300,
    emoji: '👑',
    color: 'from-purple to-violet',
  },
  {
    id: 'title_legend',
    name: 'Legend Title',
    desc: 'The most prestigious title. Only for true champions.',
    price: 500,
    emoji: '🏆',
    color: 'from-electric to-cyan',
  },
  {
    id: 'badge_flame',
    name: 'Flame Badge',
    desc: 'A flaming badge next to your name in chat and lobbies.',
    price: 250,
    emoji: '🔥',
    color: 'from-pink to-yellow',
  },
  {
    id: 'hint_pack',
    name: 'Hint Pack ×3',
    desc: 'Three in-game hints, ready to use at any moment.',
    price: 120,
    emoji: '💡',
    color: 'from-green to-cyan',
  },
]

export default function ShopPage() {
  const { user, updateUser } = useAuth()
  if (!user) return null

  const buy = (item) => {
    if (user.coins < item.price) {
      sound.error()
      return
    }
    if ((user.upgrades || []).includes(item.id)) return
    updateUser((u) => ({
      coins: u.coins - item.price,
      upgrades: [...(u.upgrades || []), item.id],
    }))
    sound.coin()
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <header className="animate-fade-up">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
          Shop
        </span>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
          Spend your <span className="text-gradient">coins</span>
        </h1>
        <p className="mt-3 text-white/60 text-lg flex items-center gap-2">
          You have{' '}
          <span className="inline-flex items-center gap-1.5 font-display font-bold text-yellow text-xl">
            <Coins size={20} /> {user.coins.toLocaleString()}
          </span>
        </p>
      </header>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ITEMS.map((item, i) => {
          const owned = (user.upgrades || []).includes(item.id)
          const affordable = user.coins >= item.price
          return (
            <GlassCard
              key={item.id}
              className="p-6 flex flex-col animate-fade-up"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} inline-flex items-center justify-center text-2xl mb-4`}>
                {item.emoji}
              </span>
              <h3 className="font-display font-bold text-lg">{item.name}</h3>
              <p className="mt-1 text-sm text-white/55 flex-1">{item.desc}</p>
              <div className="mt-4">
                {owned ? (
                  <span className="inline-flex items-center gap-1.5 text-green font-semibold text-sm">
                    <Check size={16} />
                    Owned
                  </span>
                ) : (
                  <Button
                    size="sm"
                    variant={affordable ? 'primary' : 'secondary'}
                    onClick={() => buy(item)}
                    className={!affordable ? 'opacity-60 cursor-not-allowed' : ''}
                  >
                    <Coins size={15} className="text-yellow" />
                    {item.price.toLocaleString()}
                  </Button>
                )}
              </div>
            </GlassCard>
          )
        })}
      </div>

      <p className="mt-10 text-center text-sm text-white/40 flex items-center justify-center gap-2">
        <Sparkles size={15} className="text-yellow" />
        Earn coins by playing games, winning and claiming daily rewards.
      </p>
    </div>
  )
}
