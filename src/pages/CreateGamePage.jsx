import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Bot, Users, Copy, Check, Search, Gamepad2 } from 'lucide-react'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'
import { QUIZZES } from '../data/quizzes'
import { CATEGORIES } from '../data/categories'
import { sound } from '../lib/sound'

function makePin() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export default function CreateGamePage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const presetQuiz = Number(params.get('quiz')) || null

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [selectedQuiz, setSelectedQuiz] = useState(() => (presetQuiz ? QUIZZES.find((q) => q.id === presetQuiz) : null))
  const [withBots, setWithBots] = useState(true)
  const [players, setPlayers] = useState(2)
  const [copied, setCopied] = useState(false)
  const pin = useMemo(() => makePin(), [])

  const quizzes = useMemo(() => {
    let list = QUIZZES.filter((q) => {
      const matchesCat = category === 'all' || q.category === category
      const matchesQuery = !query || q.title.toLowerCase().includes(query.toLowerCase())
      return matchesCat && matchesQuery
    })
    return list.slice(0, 8)
  }, [query, category])

  const start = () => {
    sound.win()
    const quiz = selectedQuiz || QUIZZES[0]
    navigate(`/game?quiz=${quiz.id}&bots=${withBots ? 1 : 0}&pin=${pin}&seed=${Date.now() % 100000}`)
  }

  const copyPin = async () => {
    try {
      await navigator.clipboard.writeText(pin)
      setCopied(true)
      sound.coin()
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <header className="animate-fade-up">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
          New game
        </span>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
          Create a <span className="text-gradient">game</span>
        </h1>
        <p className="mt-3 text-white/60 text-lg max-w-lg">
          Pick a topic, choose how to play and invite your friends.
        </p>
      </header>

      <div className="mt-10 grid lg:grid-cols-[1fr_340px] gap-8 items-start">
        {/* Topic picker */}
        <div className="space-y-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {/* Search + categories */}
          <div>
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search quiz topics..."
                className="w-full glass rounded-2xl pl-11 pr-4 py-3 text-white placeholder-white/40 outline-none focus:border-cyan/50 transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(22,217,255,0.12)]"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={() => setCategory('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  category === 'all' ? 'bg-gradient-to-r from-purple to-electric text-white' : 'glass text-white/60 hover:text-white'
                }`}
              >
                All
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    category === cat.id ? 'text-white' : 'glass text-white/60 hover:text-white'
                  }`}
                  style={category === cat.id ? { backgroundColor: cat.color } : undefined}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Quiz list */}
          <div className="grid sm:grid-cols-2 gap-3">
            {quizzes.map((quiz, i) => {
              const selected = selectedQuiz?.id === quiz.id
              return (
                <button
                  key={quiz.id}
                  onClick={() => {
                    setSelectedQuiz(quiz)
                    sound.click()
                  }}
                  className={`text-left glass rounded-2xl p-4 transition-all duration-200 animate-fade-up ${
                    selected
                      ? 'border-cyan/60 shadow-[0_0_20px_rgba(22,217,255,0.2)] bg-white/8'
                      : 'hover:bg-white/8 hover:-translate-y-0.5'
                  }`}
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold">{quiz.title}</span>
                    <span
                      className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selected ? 'border-cyan bg-cyan/20' : 'border-white/25'
                      }`}
                    >
                      {selected && <span className="w-2.5 h-2.5 rounded-full bg-cyan" />}
                    </span>
                  </div>
                  <p className="text-xs text-white/45 mt-1">
                    {quiz.questions} questions · {quiz.difficulty}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          {/* Game code */}
          <GlassCard className="p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">Game PIN</p>
            <p className="mt-2 font-display font-bold text-4xl tracking-[0.15em] text-gradient">{pin}</p>
            <Button variant="secondary" size="sm" className="mt-4" onClick={copyPin}>
              {copied ? <Check size={15} className="text-green" /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy code'}
            </Button>
          </GlassCard>

          {/* Bots toggle */}
          <GlassCard className="p-5">
            <button
              onClick={() => {
                setWithBots((v) => !v)
                sound.click()
              }}
              className="w-full flex items-center gap-3 text-left"
            >
              <span
                className={`w-11 h-6 rounded-full transition-all duration-300 flex items-center px-1 ${
                  withBots ? 'bg-gradient-to-r from-purple to-electric justify-end' : 'bg-white/15 justify-start'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-white shadow" />
              </span>
              <span className="flex-1">
                <span className="flex items-center gap-2 font-display font-semibold">
                  <Bot size={17} className="text-cyan" />
                  Play with bots
                </span>
                <span className="text-xs text-white/45">Fill empty seats with AI players</span>
              </span>
            </button>
            {!withBots && (
              <p className="mt-3 text-xs text-yellow/80 bg-yellow/10 border border-yellow/25 rounded-xl px-3 py-2">
                Bots disabled — invite friends by ID or share the PIN to fill the lobby.
              </p>
            )}
          </GlassCard>

          {/* Players */}
          <GlassCard className="p-5">
            <span className="flex items-center gap-2 font-display font-semibold text-sm mb-3">
              <Users size={17} className="text-purple" />
              Players {withBots ? '(incl. bots)' : ''}
            </span>
            <div className="flex items-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPlayers((p) => Math.max(2, p - 1))}
                className="!px-4"
              >
                −
              </Button>
              <span className="font-display font-bold text-xl w-8 text-center">{players}</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPlayers((p) => Math.min(8, p + 1))}
                className="!px-4"
              >
                +
              </Button>
              <span className="text-xs text-white/45 ml-1">max 8</span>
            </div>
          </GlassCard>

          {/* Selected topic summary */}
          <GlassCard className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/45 mb-2">Selected topic</p>
            {selectedQuiz ? (
              <>
                <p className="font-display font-bold text-lg">{selectedQuiz.title}</p>
                <p className="text-xs text-white/45">
                  {selectedQuiz.questions} questions · {selectedQuiz.difficulty}
                </p>
              </>
            ) : (
              <p className="text-sm text-white/45">No topic selected — will use "Space Odyssey"</p>
            )}
          </GlassCard>

          <Button onClick={start} size="lg" className="w-full">
            <Gamepad2 size={20} />
            Create & Play
          </Button>
        </div>
      </div>
    </div>
  )
}
