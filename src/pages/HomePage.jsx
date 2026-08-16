import { Sparkles, Plus, Trophy, Star, Zap, Share2, Crown, Brain, Gamepad2, Users, ListChecks, ArrowRight, CheckCircle2, FlaskConical, Sigma, Code2, Landmark, Globe2, Languages } from 'lucide-react'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'
import SectionHeading from '../components/ui/SectionHeading'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import QuizCard from '../components/ui/QuizCard'
import { STATS } from '../data/leaderboard'
import { FEATURED } from '../data/quizzes'
import { CATEGORIES } from '../data/categories'

const STEPS = [
  {
    num: '01',
    title: 'Create',
    text: 'Create your own quiz in minutes.',
    icon: Plus,
    color: 'from-purple to-violet',
    glow: 'glow-purple',
  },
  {
    num: '02',
    title: 'Share',
    text: 'Invite friends using a simple game code.',
    icon: Share2,
    color: 'from-electric to-cyan',
    glow: 'glow-cyan',
  },
  {
    num: '03',
    title: 'Play',
    text: 'Answer questions and compete in real time.',
    icon: Gamepad2,
    color: 'from-pink to-violet',
    glow: 'glow-purple',
  },
  {
    num: '04',
    title: 'Win',
    text: 'Earn points, climb the leaderboard and become the champion.',
    icon: Crown,
    color: 'from-yellow to-pink',
    glow: 'glow-cyan',
  },
]

function HeroVisual() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0" aria-hidden="true">
      {/* Glow behind */}
      <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-purple/40 via-electric/30 to-cyan/30 blur-3xl" />

      {/* Main illustration: brain + controller made of shapes */}
      <div className="relative flex items-center justify-center animate-float">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-[2.5rem] bg-gradient-to-br from-purple via-electric to-cyan p-[2px] animate-pulse-glow">
          <div className="w-full h-full rounded-[calc(2.5rem-2px)] bg-navy/80 backdrop-blur flex flex-col items-center justify-center gap-5">
            {/* Brain icon */}
            <div className="relative">
              <Brain size={96} className="text-cyan drop-shadow-[0_0_18px_rgba(22,217,255,0.8)] animate-bounce-soft" strokeWidth={1.4} />
              <span className="absolute -top-2 -right-4 text-yellow animate-wiggle">
                <Star size={26} className="fill-yellow" />
              </span>
            </div>
            {/* Controller */}
            <div className="relative">
              <Gamepad2 size={72} className="text-pink drop-shadow-[0_0_16px_rgba(255,79,139,0.7)]" strokeWidth={1.6} />
              <span className="absolute -bottom-1 -left-5 text-green animate-bounce-soft">
                <Zap size={22} className="fill-green" />
              </span>
            </div>
            <p className="font-display font-bold text-xl tracking-wide">
              PLAY<span className="text-cyan">.</span> LEARN<span className="text-cyan">.</span> GROW<span className="text-cyan">.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Floating quiz card */}
      <div className="absolute -left-2 sm:-left-8 top-6 glass-strong rounded-2xl p-3.5 animate-float" style={{ animationDelay: '0.6s' }}>
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple to-violet flex items-center justify-center">
            <ListChecks size={18} />
          </span>
          <div>
            <p className="text-xs font-semibold text-white/90">Space Odyssey</p>
            <p className="text-[10px] text-white/50">12 questions</p>
          </div>
        </div>
      </div>

      {/* Floating points */}
      <div className="absolute right-0 sm:-right-6 top-1/4 glass-strong rounded-2xl px-4 py-3 animate-float" style={{ animationDelay: '1.2s' }}>
        <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">Points</p>
        <p className="font-display font-bold text-lg text-green">+1,250</p>
      </div>

      {/* Floating rank badge */}
      <div className="absolute -left-4 sm:-left-10 bottom-10 glass-strong rounded-2xl px-4 py-3 animate-float" style={{ animationDelay: '1.8s' }}>
        <div className="flex items-center gap-2">
          <span className="text-yellow"><Trophy size={20} /></span>
          <div>
            <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">Rank</p>
            <p className="font-display font-bold text-sm">#1 Champion</p>
          </div>
        </div>
      </div>

      {/* Floating star */}
      <div className="absolute right-8 -top-4 text-yellow animate-wiggle">
        <Star size={30} className="fill-yellow" />
      </div>

      {/* Floating player dots */}
      <div className="absolute right-4 bottom-2 flex items-center -space-x-2.5 animate-float" style={{ animationDelay: '2.4s' }}>
        {['from-pink to-violet', 'from-electric to-cyan', 'from-green to-cyan', 'from-yellow to-pink'].map((g, i) => (
          <span key={i} className={`w-8 h-8 rounded-full bg-gradient-to-br ${g} border-2 border-navy inline-flex items-center justify-center text-[10px] font-bold`}>
            {['A', 'M', 'S', 'D'][i]}
          </span>
        ))}
        <span className="w-8 h-8 rounded-full glass border-2 border-navy inline-flex items-center justify-center text-[10px] text-white/70 font-bold">
          +24
        </span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* background decorations */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-purple/20 blur-[120px]" />
      <div className="absolute top-40 -right-32 w-96 h-96 rounded-full bg-electric/20 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-2 gap-14 lg:gap-8 items-center">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium text-cyan">
            <Sparkles size={15} />
            Turn knowledge into an exciting game
          </span>

          <h1 className="mt-6 font-display font-bold tracking-tight leading-[1.05] text-5xl sm:text-6xl lg:text-7xl">
            <span className="block text-white">Play. Learn.</span>
            <span className="block text-gradient">Grow.</span>
          </h1>

          <p className="mt-6 text-lg text-white/60 max-w-md">
            Turn knowledge into an exciting game. Create quizzes, challenge your friends and learn through
            competition.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to="/create-game" size="lg">
              Start Playing
              <ArrowRight size={20} />
            </Button>
            <Button to="/create" size="lg" variant="secondary">
              <Plus size={20} />
              Create Quiz
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-7 text-sm text-white/55">
            <span className="flex items-center gap-2">
              <Users size={17} className="text-cyan" />
              10K+ players
            </span>
            <span className="flex items-center gap-2">
              <Trophy size={17} className="text-yellow" />
              Daily rankings
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-green" />
              Free forever
            </span>
          </div>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        eyebrow="Numbers"
        title={<span>MindPlay <span className="text-gradient">in numbers</span></span>}
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {STATS.map((stat, i) => (
          <GlassCard
            key={stat.label}
            className="text-center py-8 px-4 animate-fade-up"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <p className="font-display font-bold text-4xl md:text-5xl text-gradient">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm font-medium text-white/60 uppercase tracking-wider">{stat.label}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        eyebrow="How it works"
        title={<span>From idea to <span className="text-gradient">champion</span></span>}
        subtitle="Four simple steps between you and the top of the leaderboard."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {STEPS.map((step, i) => (
          <GlassCard
            key={step.num}
            className="p-6 relative overflow-hidden animate-fade-up group"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <span className="absolute -top-5 -right-2 font-display font-bold text-[88px] leading-none text-white/[0.04] select-none">
              {step.num}
            </span>
            <span className={`inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} items-center justify-center ${step.glow} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
              <step.icon size={22} />
            </span>
            <h3 className="mt-5 font-display font-bold text-xl">{step.title}</h3>
            <p className="mt-2 text-sm text-white/55 leading-relaxed">{step.text}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-end justify-between mb-10">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
            Explore
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Choose your <span className="text-gradient">battlefield</span>
          </h2>
        </div>
        <Button to="/play" variant="secondary" size="sm" className="hidden sm:inline-flex">
          View all
          <ArrowRight size={16} />
        </Button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.slice(0, 6).map((cat, i) => (
          <GlassCard
            key={cat.id}
            className="p-5 flex flex-col items-center text-center gap-3 animate-fade-up group cursor-pointer"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <span
              className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: `${cat.color}22`, color: cat.color, boxShadow: `0 0 20px ${cat.color}44` }}
            >
              {cat.id === 'science' && <FlaskConical size={22} />}
            {cat.id === 'math' && <Sigma size={22} />}
            {cat.id === 'programming' && <Code2 size={22} />}
            {cat.id === 'history' && <Landmark size={22} />}
            {cat.id === 'geography' && <Globe2 size={22} />}
            {cat.id === 'english' && <Languages size={22} />}
            {cat.id === 'games' && <Gamepad2 size={22} />}
            </span>
            <p className="font-medium text-sm">{cat.name}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}

function Featured() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-end justify-between mb-10">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
            Trending
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Most played <span className="text-gradient">right now</span>
          </h2>
        </div>
        <Button to="/play" variant="secondary" size="sm" className="hidden sm:inline-flex">
          Browse all quizzes
          <ArrowRight size={16} />
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURED.map((quiz, i) => (
          <QuizCard key={quiz.id} quiz={quiz} index={i} />
        ))}
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="relative overflow-hidden rounded-[2.5rem] glass-strong px-6 py-16 md:py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-purple/25 via-electric/25 to-cyan/25 opacity-60 animate-gradient-x bg-[length:200%_200%]" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium text-yellow">
            <Zap size={15} className="fill-yellow" />
            Ready when you are
          </span>
          <h2 className="mt-6 font-display font-bold text-4xl md:text-6xl tracking-tight">
            What are you <span className="text-gradient">waiting for?</span>
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto text-lg">
            Join thousands of players. Create your first quiz or jump straight into a game.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Button to="/create-game" size="lg">
              Start Playing
              <ArrowRight size={20} />
            </Button>
            <Button to="/create" size="lg" variant="secondary">
              <Plus size={20} />
              Create Quiz
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <HowItWorks />
      <Categories />
      <Featured />
      <CTA />
    </>
  )
}
