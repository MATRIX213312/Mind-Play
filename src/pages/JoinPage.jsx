import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { LogIn, Info, Gamepad2 } from 'lucide-react'
import Button from '../components/ui/Button'

const DIGITS = 6

export default function JoinPage() {
  const [params] = useSearchParams()
  const [code, setCode] = useState((params.get('pin') || '').slice(0, DIGITS))
  const [shake, setShake] = useState(false)
  const [error, setError] = useState('')
  const inputsRef = useRef([])
  const navigate = useNavigate()

  const handleChange = (i, value) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = code.split('')
    next[i] = digit
    const joined = next.join('').slice(0, DIGITS)
    setCode(joined)
    setError('')
    if (digit && i < DIGITS - 1) {
      inputsRef.current[i + 1]?.focus()
    }
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) {
      inputsRef.current[i - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, DIGITS)
    setCode(pasted)
    inputsRef.current[Math.min(pasted.length, DIGITS - 1)]?.focus()
  }

  const join = () => {
    if (code.length === DIGITS) {
      navigate('/game')
    } else {
      setShake(true)
      setError('Please enter the full 6-digit game code')
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div className="relative min-h-[calc(100vh-72px)] flex items-center justify-center px-4 py-16 overflow-hidden">
      {/* Glow decorations */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-purple/20 blur-[120px]" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 rounded-full bg-electric/20 blur-[120px]" />

      <div className="w-full max-w-md text-center animate-fade-up">
        <span className="inline-flex w-16 h-16 rounded-3xl bg-gradient-to-br from-purple to-electric items-center justify-center glow-purple animate-bounce-soft mb-7">
          <Gamepad2 size={30} />
        </span>

        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
          Join a <span className="text-gradient">Game</span>
        </h1>
        <p className="mt-3 text-white/60">Enter the game code your host shared with you.</p>

        <div className={`mt-9 ${shake ? 'animate-shake' : ''}`}>
          <div
            className="flex justify-center gap-2 sm:gap-3"
            onPaste={handlePaste}
            aria-label="Game code input"
          >
            {Array.from({ length: DIGITS }, (_, i) => (
              <input
                key={i}
                ref={(el) => (inputsRef.current[i] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={code[i] || ''}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                aria-label={`Digit ${i + 1}`}
                className={`w-11 h-14 sm:w-13 sm:h-16 md:w-14 md:h-[72px] text-center font-display font-bold text-2xl rounded-2xl glass outline-none transition-all duration-300 focus:scale-105 focus:border-cyan/60 focus:shadow-[0_0_24px_rgba(22,217,255,0.35)] ${
                  code[i] ? 'border-cyan/40 shadow-[0_0_18px_rgba(22,217,255,0.2)]' : 'border-white/10'
                }`}
              />
            ))}
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-pink">{error}</p>}

        <Button onClick={join} size="lg" className="mt-8 w-full sm:w-auto px-14">
          Join Game
          <LogIn size={20} />
        </Button>

        <p className="mt-6 text-xs text-white/40 flex items-center justify-center gap-1.5">
          <Info size={13} />
          Tip: try entering 482913
        </p>
        {code.length === DIGITS && (
          <p className="mt-3 text-xs text-green flex items-center justify-center gap-1.5 animate-fade-in">
            <Info size={13} />
            Code loaded from invite — press Join Game
          </p>
        )}
      </div>
    </div>
  )
}
