import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Clock, Users, Home, RotateCcw, Trophy, Medal, Crown, X, Check, Lightbulb, Coins, UserPlus, Copy, Check as CheckIcon,
} from 'lucide-react'
import Button from '../components/ui/Button'
import Confetti from '../components/ui/Confetti'
import Logo, { LogoMark } from '../components/ui/Logo'
import { QUIZZES } from '../data/quizzes'
import { questionsForCategory } from '../data/questionBank'
import { GAME_PLAYERS } from '../data/gameQuestions'
import { useAuth } from '../lib/auth'
import { sound } from '../lib/sound'
import { GAME_COINS, HINT_COST, WIN_BONUS } from '../lib/coins'
import { getUserByUid, pushNotif } from '../lib/storage'

const ANSWER_COLORS = [
  { bg: 'from-[#FF4F8B] to-[#B832FF]', solid: '#FF4F8B' },
  { bg: 'from-[#168CFF] to-[#16D9FF]', solid: '#168CFF' },
  { bg: 'from-[#FFB52E] to-[#FF4F8B]', solid: '#FFB52E' },
  { bg: 'from-[#16D9A0] to-[#16D9FF]', solid: '#16D9A0' },
]

const MEDALS = [
  { color: 'text-yellow', label: 'Gold', icon: Crown },
  { color: 'text-white/80', label: 'Silver', icon: Medal },
  { color: 'text-[#cd7f32]', label: 'Bronze', icon: Medal },
]

const PHASE = { LOBBY: 'lobby', QUESTION: 'question', RESULT: 'result', LEADERBOARD: 'leaderboard', FINAL: 'final' }

function makeBots(questions, seed) {
  return GAME_PLAYERS.map((p, pi) => ({
    ...p,
    score: 0,
    correctCount: 0,
    answers: questions.map((q, qi) => {
      const rand = (p.name.length * 31 + qi * 17 + pi * 7 + seed) % 100 / 100
      return rand < p.skill
    }),
  }))
}

export default function GamePage() {
  const navigate = useNavigate()
  const { user, updateUser } = useAuth()
  const [params] = useSearchParams()

  const quiz = QUIZZES.find((q) => q.id === Number(params.get('quiz'))) || QUIZZES[0]
  const withBots = params.get('bots') !== '0'
  const pin = params.get('pin') || '482913'
  const seed = Number(params.get('seed')) || 0

  const questions = useMemo(() => questionsForCategory(quiz.category, 10, seed), [quiz.category, seed])
  const [phase, setPhase] = useState(PHASE.LOBBY)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [players, setPlayers] = useState(() => makeBots(questions, seed))
  const [selected, setSelected] = useState(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const [result, setResult] = useState(null)
  const [playerCorrect, setPlayerCorrect] = useState(0)
  const [hintUsed, setHintUsed] = useState(false)
  const [hintIds, setHintIds] = useState([])
  const [lobbyPlayers, setLobbyPlayers] = useState(1)
  const [showConfetti, setShowConfetti] = useState(false)
  const [reward, setReward] = useState(null)
  const [copied, setCopied] = useState(false)
  const tickPlayedRef = useRef(false)
  const timerRef = useRef(null)
  const answerRef = useRef(null)

  const question = questions[questionIndex]
  const yourScore = useMemo(() => players.find((p) => p.name === 'You') || { score: 0 }, [players])

  // ── Lobby simulation ────────────────────────────────
  useEffect(() => {
    if (phase !== PHASE.LOBBY) return
    if (!withBots) return
    const interval = setInterval(() => {
      setLobbyPlayers((n) => {
        if (n >= players.length) {
          clearInterval(interval)
          return n
        }
        return n + 1
      })
    }, 700)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, withBots])

  const startGame = () => {
    sound.win()
    const you = {
      name: 'You',
      color: 'from-purple to-cyan',
      score: 0,
      correctCount: 0,
      answers: questions.map(() => false),
      uid: user?.uid,
    }
    const bots = withBots ? players : []
    setPlayers([you, ...bots])
    setQuestionIndex(0)
    setPlayerCorrect(0)
    setSelected(null)
    setHintUsed(false)
    setHintIds([])
    tickPlayedRef.current = false
    setTimeLeft(questions[0].timeLimit)
    setPhase(PHASE.QUESTION)
  }

  const handleAnswer = (index) => {
    if (selected !== null || phase !== PHASE.QUESTION) return
    setSelected(index)
    clearInterval(timerRef.current)

    const isCorrect = index === question.correct
    const timeBonus = Math.round((timeLeft / question.timeLimit) * question.points * 0.2)
    const earned = isCorrect ? question.points + timeBonus : 0
    if (isCorrect) sound.correct()
    else sound.wrong()

    setPlayers((prev) =>
      prev.map((p) => {
        if (p.name === 'You') {
          return {
            ...p,
            score: p.score + earned,
            correctCount: p.correctCount + (isCorrect ? 1 : 0),
          }
        }
        const correct = p.answers[questionIndex]
        const botPoints = correct ? question.points * 0.7 + Math.floor(Math.random() * 200) : 0
        return {
          ...p,
          score: p.score + botPoints,
          correctCount: p.correctCount + (correct ? 1 : 0),
        }
      }),
    )

    setResult({ correct: isCorrect, points: earned })
    if (isCorrect) setPlayerCorrect((c) => c + 1)
    setTimeout(() => setPhase(PHASE.RESULT), 1500)
  }

  // Keep the latest handleAnswer available to the timer interval
  useEffect(() => {
    answerRef.current = handleAnswer
  })

  // ── Timer ────────────────────────────────────────────
  useEffect(() => {
    if (phase !== PHASE.QUESTION) return
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          answerRef.current(-1)
          return 0
        }
        if (t <= 6 && !tickPlayedRef.current) {
          tickPlayedRef.current = true
          sound.tick()
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [phase, questionIndex])

  const useHint = () => {
    if (hintUsed || selected !== null) return
    if (!user || user.coins < HINT_COST) {
      sound.error()
      return
    }
    // remove two wrong answers
    const wrongIds = question.options
      .map((_, i) => i)
      .filter((i) => i !== question.correct)
    const shuffled = [...wrongIds].sort(() => Math.random() - 0.5)
    const ids = shuffled.slice(0, 2)
    setHintIds(ids)
    setHintUsed(true)
    updateUser((u) => ({ coins: u.coins - HINT_COST }))
    sound.coin()
  }

  const showLeaderboard = () => setPhase(PHASE.LEADERBOARD)

  const nextQuestion = () => {
    if (questionIndex + 1 >= questions.length) {
      const sorted = [...players].sort((a, b) => b.score - a.score)
      const rank = sorted.findIndex((p) => p.name === 'You') + 1
      const won = rank === 1
      const coinsEarned = GAME_COINS + (won ? WIN_BONUS : 0)
      const xpEarned = Math.round(yourScore.score / 10)
      setReward({ coins: coinsEarned, xp: xpEarned, won, rank })
      setPhase(PHASE.FINAL)
      if (won) {
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 6000)
        sound.win()
      } else {
        sound.lose()
      }
      if (user) {
        updateUser((u) => ({
          coins: u.coins + coinsEarned,
          xp: u.xp + xpEarned,
          games: u.games + 1,
          wins: u.wins + (won ? 1 : 0),
          avgScore: u.games === 0 ? yourScore.score : Math.round((u.avgScore * u.games + yourScore.score) / (u.games + 1)),
        }))
      }
      return
    }
    const next = questionIndex + 1
    setQuestionIndex(next)
    setSelected(null)
    setResult(null)
    setHintUsed(false)
    setHintIds([])
    tickPlayedRef.current = false
    setTimeLeft(questions[next].timeLimit)
    setPhase(PHASE.QUESTION)
  }

  const sortedPlayers = useMemo(() => [...players].sort((a, b) => b.score - a.score), [players])
  const yourRank = sortedPlayers.findIndex((p) => p.name === 'You') + 1

  const copyPin = async () => {
    try {
      await navigator.clipboard.writeText(pin)
      setCopied(true)
      sound.coin()
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* ignore */
    }
  }

  const inviteFriend = (friend) => {
    pushNotif(friend.uid, {
      type: 'invite',
      text: `${user?.name || 'Someone'} invited you to a game. PIN: ${pin}`,
      pin,
      fromUid: user?.uid,
    })
    sound.notify()
  }

  // ── Lobby ────────────────────────────────────────────
  if (phase === PHASE.LOBBY) {
    const friends = (user?.friends || []).map(getUserByUid).filter(Boolean)
    return (
      <div className="min-h-[calc(100vh-72px)] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md text-center animate-fade-up">
          <div className="flex items-center justify-center gap-3 mb-2">
            <LogoMark size={40} />
            <h1 className="font-display font-bold text-3xl">MindPlay</h1>
          </div>
          <p className="text-sm text-white/50 mb-6">{quiz.title}</p>

          <div className="glass-strong rounded-3xl p-8 animate-pulse-glow">
            <p className="text-sm text-white/50 font-semibold uppercase tracking-[0.25em]">Game PIN</p>
            <p className="mt-2 font-display font-bold text-5xl md:text-6xl tracking-[0.15em] text-gradient">
              {pin.slice(0, 3)} {pin.slice(3)}
            </p>
            <Button variant="secondary" size="sm" className="mt-4" onClick={copyPin}>
              {copied ? <CheckIcon size={15} className="text-green" /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy PIN'}
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {Array.from({ length: Math.max(1, lobbyPlayers) }, (_, i) => {
              const p = players[i]
              return (
                <span
                  key={i}
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${p?.color || 'from-purple to-cyan'} border-2 border-navy inline-flex items-center justify-center text-xs font-bold animate-pop-in`}
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  {p?.name?.[0] || '?'}
                </span>
              )
            })}
            {!withBots && (
              <span className="w-10 h-10 rounded-full glass border-2 border-navy inline-flex items-center justify-center text-[10px] text-white/60 font-bold animate-pop-in" style={{ animationDelay: '0.3s' }}>
                +?
              </span>
            )}
          </div>
          <p className="mt-4 text-white/50 text-sm">
            {withBots ? (
              <>
                <span className="font-semibold text-white">{lobbyPlayers}</span> players in the room
              </>
            ) : (
              <span>Bots disabled — waiting for friends to join</span>
            )}
          </p>

          {/* Invite friends */}
          {friends.length > 0 && (
            <div className="mt-6 text-left glass-strong rounded-2xl p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/50 mb-3">
                <UserPlus size={14} className="text-cyan" />
                Invite friends
              </p>
              <div className="flex flex-wrap gap-2">
                {friends.map((f) => (
                  <button
                    key={f.uid}
                    onClick={() => inviteFriend(f)}
                    className="glass rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors"
                  >
                    <span className={`w-6 h-6 rounded-full bg-gradient-to-br ${f.color} inline-flex items-center justify-center text-[9px] font-bold`}>
                      {f.name[0]}
                    </span>
                    {f.name}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-white/35">Friends get a notification with the PIN to join.</p>
            </div>
          )}

          <Button onClick={startGame} size="lg" className="mt-8 w-full sm:w-auto px-14">
            Start Game
          </Button>
        </div>
      </div>
    )
  }

  // ── Final ────────────────────────────────────────────
  if (phase === PHASE.FINAL) {
    const total = questions.length
    const accuracy = total ? Math.round((playerCorrect / total) * 100) : 0
    return (
      <div className="relative min-h-[calc(100vh-72px)] flex items-center justify-center px-4 py-16">
        {showConfetti && <Confetti />}
        <div className="w-full max-w-lg text-center animate-scale-in">
          <div className="text-6xl mb-4 animate-bounce-soft">{reward?.won ? '🏆' : '🎮'}</div>
          <h1 className="font-display font-bold text-5xl md:text-6xl tracking-tight">
            Game <span className="text-gradient">Over!</span>
          </h1>
          <p className="mt-3 text-white/55">{reward?.won ? 'Champion! You topped the leaderboard!' : 'That was a great game. Here is how you did:'}</p>

          <div className="mt-9 glass-strong rounded-3xl p-8">
            <p className="text-sm text-white/50 font-semibold uppercase tracking-widest">Your Rank</p>
            <div className="mt-2 flex items-center justify-center gap-3">
              <span className="font-display font-bold text-7xl text-gradient">#{yourRank}</span>
              {yourRank === 1 && <Trophy size={36} className="text-yellow animate-wiggle" />}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-4">
                <p className="text-xs text-white/45 uppercase tracking-wider">Score</p>
                <p className="mt-1 font-display font-bold text-2xl text-cyan">{yourScore.score.toLocaleString()}</p>
              </div>
              <div className="glass rounded-2xl p-4">
                <p className="text-xs text-white/45 uppercase tracking-wider">Correct</p>
                <p className="mt-1 font-display font-bold text-2xl text-green">{playerCorrect} / {total}</p>
              </div>
              <div className="glass rounded-2xl p-4">
                <p className="text-xs text-white/45 uppercase tracking-wider">Accuracy</p>
                <p className="mt-1 font-display font-bold text-2xl text-purple">{accuracy}%</p>
              </div>
              <div className="glass rounded-2xl p-4">
                <p className="text-xs text-white/45 uppercase tracking-wider">Rewards</p>
                <p className="mt-1 font-display font-bold text-lg">
                  <span className="text-yellow">+{reward?.coins}🪙</span>{' '}
                  <span className="text-cyan">+{reward?.xp} XP</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Button onClick={startGame} size="lg">
              <RotateCcw size={20} />
              Play Again
            </Button>
            <Button onClick={() => navigate('/')} size="lg" variant="secondary">
              <Home size={20} />
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // ── Question / Result ────────────────────────────────
  const isResult = phase === PHASE.RESULT
  const progress = (timeLeft / question.timeLimit) * 100

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-10">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 animate-fade-in flex-wrap">
        <div className="flex items-center gap-2.5">
          <Logo size={30} withText={false} />
          <span className="font-display font-bold hidden sm:block">MindPlay</span>
          <span className="hidden sm:block h-5 w-px bg-white/15" />
          <span className="font-display font-semibold text-sm text-white/80">
            PIN: <span className="text-gradient font-bold tracking-widest">{pin.slice(0, 3)} {pin.slice(3)}</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm flex-wrap">
          <span className="glass rounded-xl px-3 py-2 flex items-center gap-1.5 font-medium">
            <Clock size={15} className="text-cyan" />
            {question.timeLimit}s
          </span>
          <span className="glass rounded-xl px-3 py-2 flex items-center gap-1.5 font-medium">
            <Users size={15} className="text-purple" />
            {players.length}
          </span>
          <span className="glass rounded-xl px-3 py-2 flex items-center gap-1.5 font-medium">
            <Coins size={15} className="text-yellow" />
            <span className="text-yellow font-bold">{user ? user.coins.toLocaleString() : '—'}</span>
          </span>
        </div>
      </div>

      {/* Progress + hint */}
      <div className="mt-6 flex items-center justify-between text-xs font-semibold text-white/50 uppercase tracking-wider animate-fade-in">
        <span>
          Question {questionIndex + 1} / {questions.length}
        </span>
        <button
          onClick={useHint}
          disabled={hintUsed || selected !== null}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition-all ${
            hintUsed
              ? 'text-white/30 bg-white/5 cursor-default'
              : user && user.coins >= HINT_COST
                ? 'text-yellow bg-yellow/10 border border-yellow/30 hover:bg-yellow/20'
                : 'text-white/30 bg-white/5 cursor-not-allowed'
          }`}
          title="Remove two wrong answers"
        >
          <Lightbulb size={14} />
          {hintUsed ? 'Hint used' : `Hint (${HINT_COST} 🪙)`}
        </button>
      </div>

      {/* Question card */}
      <div key={questionIndex} className="mt-3 glass-strong rounded-3xl p-6 md:p-10 animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/45">{question.points} pts</span>
          <div className="w-40 h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-linear ${
                progress > 40
                  ? 'bg-gradient-to-r from-green to-cyan'
                  : progress > 15
                    ? 'bg-gradient-to-r from-yellow to-pink'
                    : 'bg-gradient-to-r from-pink to-red-500 animate-pulse'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h2 className="font-display font-bold text-2xl md:text-4xl text-center leading-snug">{question.text}</h2>

        {/* Answers */}
        <div className="mt-8 grid sm:grid-cols-2 gap-3 md:gap-4">
          {question.options.map((option, i) => {
            const color = ANSWER_COLORS[i % ANSWER_COLORS.length]
            let state = 'idle'
            if (hintIds.includes(i) && !isResult && selected === null) {
              state = 'hidden'
            }
            if (isResult || selected !== null) {
              if (i === question.correct) state = 'correct'
              else if (selected === i) state = 'wrong'
              else state = 'dim'
            }
            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={selected !== null || state === 'hidden'}
                className={`
                  relative rounded-2xl px-5 py-5 md:py-6 font-display font-semibold text-left transition-all duration-300
                  ${state === 'idle' ? `bg-gradient-to-br ${color.bg} hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(255,255,255,0.12)] active:scale-[0.98]` : ''}
                  ${state === 'correct' ? 'bg-gradient-to-br from-green to-cyan shadow-[0_0_24px_rgba(22,217,160,0.35)] scale-[1.02] animate-pop-in' : ''}
                  ${state === 'wrong' ? 'bg-gradient-to-br from-pink to-red-500 animate-shake' : ''}
                  ${state === 'dim' ? 'bg-white/6 opacity-40' : ''}
                  ${state === 'hidden' ? 'bg-white/5 opacity-30 cursor-not-allowed' : ''}
                `}
                style={state === 'idle' ? { boxShadow: `0 6px 22px -12px ${color.solid}88` } : undefined}
              >
                <span className="inline-flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-white/20 inline-flex items-center justify-center text-sm shrink-0">
                    {['A', 'B', 'C', 'D'][i]}
                  </span>
                  <span className="text-base md:text-lg leading-snug">
                    {state === 'hidden' ? '—' : option}
                  </span>
                </span>
                {(state === 'correct' || state === 'wrong') && (
                  <span className="absolute top-3 right-3">
                    {state === 'correct' ? <Check size={20} className="text-white" /> : <X size={20} className="text-white" />}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Result overlay */}
      {isResult && result && (
        <div className="mt-6 glass-strong rounded-3xl p-6 md:p-8 text-center animate-pop-in">
          {result.correct ? (
            <>
              <div className="text-5xl animate-bounce-soft">🎉</div>
              <h3 className="mt-2 font-display font-bold text-3xl text-green">Correct!</h3>
              <p className="mt-2 text-white/60">
                You earned <span className="font-bold text-cyan text-xl">+{result.points.toLocaleString()}</span> points
              </p>
              <p className="mt-1 text-sm text-white/45">
                Correct answer: <span className="text-white font-semibold">{question.options[question.correct]}</span>
              </p>
            </>
          ) : (
            <>
              <div className="text-5xl animate-shake inline-block">😅</div>
              <h3 className="mt-2 font-display font-bold text-3xl text-pink">Not quite!</h3>
              <p className="mt-2 text-white/60">
                The correct answer was <span className="text-white font-semibold">{question.options[question.correct]}</span>
              </p>
              <p className="mt-1 text-sm text-white/45">You'll get the next one!</p>
            </>
          )}
          <Button onClick={showLeaderboard} size="lg" className="mt-6 px-12">
            View Leaderboard
            <Trophy size={18} />
          </Button>
        </div>
      )}

      {/* Leaderboard after each question */}
      {phase === PHASE.LEADERBOARD && (
        <Leaderboard
          players={sortedPlayers}
          onContinue={nextQuestion}
          isLast={questionIndex + 1 >= questions.length}
        />
      )}
    </div>
  )
}

function Leaderboard({ players, onContinue, isLast }) {
  return (
    <div className="mt-8 glass-strong rounded-3xl p-6 md:p-8 animate-scale-in">
      <h3 className="font-display font-bold text-2xl text-center mb-6">
        <Trophy size={22} className="inline text-yellow mr-2" />
        Leaderboard
      </h3>
      <div className="space-y-2.5">
        {players.map((p, i) => {
          const medal = i < 3 ? MEDALS[i] : null
          const isYou = p.name === 'You'
          const Icon = medal?.icon
          return (
            <div
              key={p.name}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-2xl animate-fade-up
                ${isYou ? 'glass-strong border-cyan/40' : 'glass'}
                ${i === 0 ? 'border-yellow/30' : ''}
              `}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <span className="w-8 text-center font-display font-bold text-lg shrink-0">
                {i === 0 && medal ? (
                  <Icon size={22} className={`mx-auto ${medal.color}`} />
                ) : (
                  <span className={i < 3 ? medal?.color : 'text-white/40'}>{i + 1}</span>
                )}
              </span>
              <span
                className={`w-9 h-9 rounded-full bg-gradient-to-br ${p.color} inline-flex items-center justify-center text-xs font-bold shrink-0 border-2 ${isYou ? 'border-cyan' : 'border-navy'}`}
              >
                {p.name[0]}
              </span>
              <span className={`flex-1 font-semibold ${isYou ? 'text-cyan' : 'text-white/90'}`}>
                {p.name}
                {isYou && <span className="ml-2 text-[10px] uppercase tracking-wider text-cyan/70">You</span>}
              </span>
              <span className="text-xs text-white/45 hidden sm:block">{p.correctCount} correct</span>
              <span className={`font-display font-bold ${i === 0 ? 'text-yellow' : 'text-white/85'}`}>
                {p.score.toLocaleString()}
              </span>
            </div>
          )
        })}
      </div>
      <Button onClick={onContinue} size="lg" className="mt-6 w-full sm:w-auto">
        {isLast ? 'See Final Results' : 'Next Question'}
      </Button>
    </div>
  )
}
