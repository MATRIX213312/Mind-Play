import { useState } from 'react'
import { Lock, UserPlus } from 'lucide-react'
import { useAuth } from '../../lib/auth'
import AuthModal from './AuthModal'
import Button from '../ui/Button'

export default function RequireAuth({ children }) {
  const { user } = useAuth()
  const [modal, setModal] = useState(null)

  if (!user) {
    return (
      <div className="relative">
        {/* blurred, non-interactive content behind */}
        <div className="pointer-events-none select-none blur-[3px] opacity-40 scale-[0.99]" aria-hidden="true">
          {children}
        </div>
        {/* gate overlay */}
        <div className="absolute inset-0 flex items-center justify-center px-4 py-10">
          <div className="max-w-sm w-full glass-strong rounded-3xl p-8 text-center animate-pop-in">
            <span className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-purple to-electric items-center justify-center mx-auto">
              <Lock size={24} />
            </span>
            <h2 className="mt-5 font-display font-bold text-2xl">You must register</h2>
            <p className="mt-2 text-white/55 text-sm leading-relaxed">
              Create a free account to play games, create quizzes, add friends and climb the leaderboard.
            </p>
            <Button onClick={() => setModal('register')} className="w-full mt-6" size="lg">
              <UserPlus size={19} />
              Registration
            </Button>
            <Button onClick={() => setModal('login')} variant="secondary" className="w-full mt-3">
              I already have an account
            </Button>
            <p className="mt-4 text-[11px] text-white/30">
              Demo: <span className="text-white/50">demo.alex / demo123</span>
            </p>
          </div>
        </div>
        {modal && <AuthModal mode={modal} onClose={() => setModal(null)} />}
      </div>
    )
  }

  return children
}
