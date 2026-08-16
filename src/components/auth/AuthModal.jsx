import { useState } from 'react'
import { X, UserPlus, LogIn, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../../lib/auth'
import { sound } from '../../lib/sound'
import { LogoMark } from '../ui/Logo'
import Button from '../ui/Button'

export default function AuthModal({ mode: initialMode = 'register', onClose }) {
  const { register, login } = useAuth()
  const [mode, setMode] = useState(initialMode)
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (mode === 'register') {
      if (password !== confirm) {
        setError('Passwords do not match.')
        sound.error()
        return
      }
      const res = register({ name, username, password })
      if (!res.ok) {
        setError(res.error)
        sound.error()
        return
      }
      sound.win()
      setSuccess(true)
      setTimeout(onClose, 1400)
    } else {
      const res = login({ username, password, remember })
      if (!res.ok) {
        setError(res.error)
        sound.error()
        return
      }
      sound.win()
      setSuccess(true)
      setTimeout(onClose, 1400)
    }
  }

  const inputClass =
    'w-full glass rounded-xl px-4 py-3 text-white placeholder-white/35 outline-none focus:border-cyan/50 transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(22,217,255,0.12)]'

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 overflow-y-auto py-8">
      <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md glass-strong rounded-3xl p-7 md:p-8 animate-pop-in my-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-white/50 hover:text-white hover:bg-white/8 transition-colors"
          aria-label="Close"
        >
          <X size={19} />
        </button>

        <div className="flex flex-col items-center text-center">
          <LogoMark size={52} />
          <h2 className="mt-4 font-display font-bold text-2xl">
            {mode === 'register' ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="mt-1 text-sm text-white/55">
            {mode === 'register'
              ? 'Join MindPlay to play, earn coins and compete.'
              : 'Log in to continue your journey.'}
          </p>
        </div>

        {success ? (
          <div className="mt-8 text-center animate-scale-in">
            <div className="text-4xl">🎉</div>
            <p className="mt-2 font-display font-bold text-lg text-green">
              {mode === 'register' ? 'Account created!' : 'Welcome back!'}
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-7 space-y-4">
            {mode === 'register' && (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
                autoFocus
              />
            )}
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={mode === 'register' ? 'Username (login)' : 'Username'}
              className={inputClass}
              autoFocus={mode === 'login'}
            />
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-white/40 hover:text-white transition-colors"
                aria-label="Toggle password visibility"
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {mode === 'register' && (
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Confirm password"
                className={inputClass}
              />
            )}

            <label className="flex items-center gap-2.5 text-sm text-white/60 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded accent-[#168CFF]"
              />
              Remember my account
            </label>

            {error && (
              <p className="text-sm text-pink bg-pink/10 border border-pink/25 rounded-xl px-3 py-2">{error}</p>
            )}

            <Button type="submit" className="w-full" size="lg">
              {mode === 'register' ? (
                <>
                  <UserPlus size={19} /> Registration
                </>
              ) : (
                <>
                  <LogIn size={19} /> Log in
                </>
              )}
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-white/55">
          {mode === 'register' ? (
            <>
              Already have an account?{' '}
              <button
                onClick={() => {
                  setMode('login')
                  setError('')
                }}
                className="font-semibold text-cyan hover:underline"
              >
                Log in
              </button>
            </>
          ) : (
            <>
              New to MindPlay?{' '}
              <button
                onClick={() => {
                  setMode('register')
                  setError('')
                }}
                className="font-semibold text-cyan hover:underline"
              >
                Registration
              </button>
            </>
          )}
        </p>
        <p className="mt-4 text-[11px] text-center text-white/30">
          Demo accounts: <span className="text-white/50">demo.alex</span> / <span className="text-white/50">demo123</span>
        </p>
      </div>
    </div>
  )
}
