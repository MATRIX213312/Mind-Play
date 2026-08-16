import { Link } from 'react-router-dom'
import { Play, Star, Users, ListChecks, Trophy } from 'lucide-react'
import { categoryById } from '../../data/categories'
import GlassCard from './GlassCard'

const DIFFICULTY_COLORS = {
  Easy: 'text-green border-green/40 bg-green/10',
  Medium: 'text-yellow border-yellow/40 bg-yellow/10',
  Hard: 'text-pink border-pink/40 bg-pink/10',
}

export default function QuizCard({ quiz, index = 0 }) {
  const category = categoryById(quiz.category)
  return (
    <GlassCard
      className="group overflow-hidden animate-fade-up flex flex-col"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {/* Cover */}
      <div className={`relative h-36 bg-gradient-to-br ${quiz.color} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.5),transparent_50%)]" />
        <span className="relative text-4xl font-display font-bold text-white drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
          {category ? category.name[0] : 'Q'}
        </span>
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-navy/50 backdrop-blur px-2.5 py-1 text-xs font-semibold text-white">
          <Star size={12} className="text-yellow fill-yellow" />
          {quiz.rating}
        </span>
        <span
          className={`absolute bottom-3 left-3 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFFICULTY_COLORS[quiz.difficulty]}`}
        >
          {quiz.difficulty}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display font-bold text-lg leading-snug group-hover:text-cyan transition-colors">
          {quiz.title}
        </h3>
        <p className="text-sm text-white/55 mt-1">by {quiz.author}</p>

        <div className="mt-4 flex items-center gap-4 text-xs text-white/60">
          <span className="inline-flex items-center gap-1.5">
            <ListChecks size={14} className="text-electric" />
            {quiz.questions} questions
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users size={14} className="text-cyan" />
            {quiz.players.toLocaleString()}
          </span>
          {quiz.plays > 5000 && (
            <span className="inline-flex items-center gap-1.5 text-yellow">
              <Trophy size={14} />
              Popular
            </span>
          )}
        </div>

        <Link
          to={`/create-game?quiz=${quiz.id}`}
          className="mt-5 btn-gradient text-white rounded-xl px-4 py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2 glow-purple group-hover:btn-gradient-hover hover:glow-cyan"
        >
          <Play size={15} className="fill-white" />
          Play
        </Link>
      </div>
    </GlassCard>
  )
}
