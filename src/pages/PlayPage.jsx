import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, Flame, Clock, ThumbsUp, Sparkles } from 'lucide-react'
import { QUIZZES } from '../data/quizzes'
import { CATEGORIES } from '../data/categories'
import QuizCard from '../components/ui/QuizCard'

const SORTS = [
  { id: 'popular', label: 'Most Popular', icon: Flame },
  { id: 'new', label: 'Newest', icon: Clock },
  { id: 'rating', label: 'Top Rated', icon: ThumbsUp },
]

export default function PlayPage() {
  const [params, setParams] = useSearchParams()
  // query is derived from the URL (?q=) so navbar search works in both directions
  const query = params.get('q') || ''
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('popular')

  const filtered = useMemo(() => {
    let list = QUIZZES.filter((q) => {
      const matchesQuery =
        !query ||
        q.title.toLowerCase().includes(query.toLowerCase()) ||
        q.author.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category === 'all' || q.category === category
      return matchesQuery && matchesCategory
    })
    if (sort === 'popular') list = [...list].sort((a, b) => b.plays - a.plays)
    if (sort === 'new') list = [...list].sort((a, b) => b.id - a.id)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [query, category, sort])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <header className="animate-fade-up">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
          Play
        </span>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
          What do you want to <span className="text-gradient">play?</span>
        </h1>
        <p className="mt-3 text-white/60 text-lg max-w-lg">
          Find a quiz, invite your friends and start competing in seconds.
        </p>
      </header>

      {/* Search + sort */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.1s' }}>
        <div className="relative flex-1">
          <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setParams({ q: e.target.value })}
            placeholder="Search quizzes or creators..."
            className="w-full glass rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder-white/40 outline-none focus:border-cyan/50 transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(22,217,255,0.15)]"
          />
        </div>
        <div className="flex items-center gap-2 glass rounded-2xl px-2 py-1.5">
          <SlidersHorizontal size={16} className="ml-2 text-white/40 shrink-0" />
          {SORTS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSort(s.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                sort === s.id ? 'bg-gradient-to-r from-purple to-electric text-white glow-purple' : 'text-white/55 hover:text-white'
              }`}
            >
              <s.icon size={14} />
              <span className="hidden md:inline">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Category pills */}
      <div className="mt-6 flex flex-wrap gap-2 animate-fade-up" style={{ animationDelay: '0.15s' }}>
        <button
          onClick={() => setCategory('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            category === 'all'
              ? 'bg-gradient-to-r from-purple to-electric text-white glow-purple'
              : 'glass text-white/60 hover:text-white hover:bg-white/10'
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              category === cat.id
                ? 'text-white'
                : 'glass text-white/60 hover:text-white hover:bg-white/10'
            }`}
            style={category === cat.id ? { backgroundColor: cat.color, boxShadow: `0 0 20px ${cat.color}66` } : undefined}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="mt-10">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <Sparkles size={40} className="mx-auto text-white/25" />
            <p className="mt-4 text-white/50 font-medium">No quizzes found. Try a different search.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((quiz, i) => (
              <QuizCard key={quiz.id} quiz={quiz} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
