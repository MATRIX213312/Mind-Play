import { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Bell, Menu, Search, X, LogIn, Coins, User, Users, ShoppingBag, LogOut, Volume2, VolumeX, UserPlus,
} from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import DailyReward from '../ui/DailyReward'
import AuthModal from '../auth/AuthModal'
import { useAuth } from '../../lib/auth'
import { getNotifs, markNotifsRead } from '../../lib/storage'
import { sound } from '../../lib/sound'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/play', label: 'Play' },
  { to: '/create-game', label: 'Create Game' },
  { to: '/create', label: 'Create Quiz' },
  { to: '/leaderboard', label: 'Leaderboard' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [profileMenu, setProfileMenu] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [now, setNow] = useState(() => Date.now())
  const [muted, setMuted] = useState(sound.muted)
  const [authModal, setAuthModal] = useState(null)
  const navigate = useNavigate()
  const bellRef = useRef(null)

  // notifications read from storage; re-reads whenever the clock ticks (every 5s) or user changes
  const notifs = user ? getNotifs(user.uid) : []
  const notifCount = notifs.filter((n) => !n.read).length

  // periodic refresh: notifications + clock for "time ago" labels
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close dropdowns on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const submitSearch = (e) => {
    e.preventDefault()
    sound.click()
    navigate(`/play?q=${encodeURIComponent(searchQuery)}`)
    setOpen(false)
  }

  const openBell = () => {
    setBellOpen((v) => !v)
    if (user) {
      markNotifsRead(user.uid)
      setNow(Date.now())
      sound.click()
    }
  }

  const timeAgo = (t, now) => {
    const diff = now - t
    if (diff < 3600000) return `${Math.max(1, Math.floor(diff / 60000))}m`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`
    return `${Math.floor(diff / 86400000)}d`
  }

  const avatarMenu = [
    { label: 'My Profile', icon: User, to: '/profile' },
    { label: 'Friends', icon: Users, to: '/friends' },
    { label: 'Shop', icon: ShoppingBag, to: '/shop' },
    { label: 'Notifications', icon: Bell, to: '/notifications' },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? 'bg-navy/80 backdrop-blur-xl border-b border-white/8 shadow-[0_10px_40px_-15px_rgba(2,8,28,0.8)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo tagline />
          <div className="hidden lg:flex items-center gap-1">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]'
                      : 'text-white/60 hover:text-white hover:bg-white/6'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          {/* Search */}
          <form onSubmit={submitSearch} className="relative hidden xl:block">
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search quizzes..."
              className="w-52 glass rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-white/35 outline-none focus:border-cyan/50 transition-all duration-300 focus:shadow-[0_0_0_3px_rgba(22,217,255,0.12)]"
            />
          </form>
          <button
            aria-label="Search"
            onClick={() => navigate('/play')}
            className="xl:hidden p-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/8 transition-colors"
          >
            <Search size={19} />
          </button>

          {/* Sound toggle */}
          <button
            aria-label="Toggle sound"
            onClick={() => setMuted(sound.toggle())}
            className="p-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/8 transition-colors"
          >
            {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
          </button>

          {/* Daily reward */}
          <DailyReward />

          {/* Bell */}
          <div className="relative" ref={bellRef}>
            <button
              aria-label="Notifications"
              onClick={openBell}
              className="relative p-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/8 transition-colors"
            >
              <Bell size={19} />
              {notifCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-pink text-[10px] font-bold flex items-center justify-center animate-pop-in">
                  {notifCount}
                </span>
              )}
            </button>

            {bellOpen && (
              <div className="absolute right-0 top-12 w-80 glass-strong rounded-2xl overflow-hidden animate-scale-in z-50">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
                  <span className="font-display font-bold text-sm">Notifications</span>
                  <button
                    onClick={() => navigate('/notifications')}
                    className="text-xs text-cyan hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifs.length === 0 ? (
                    <p className="p-5 text-sm text-white/45 text-center">No notifications yet</p>
                  ) : (
                    notifs.slice(0, 6).map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          setBellOpen(false)
                          navigate('/notifications')
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-white/6 transition-colors border-b border-white/5 last:border-0"
                      >
                        <p className="text-sm text-white/85 leading-snug">{n.text}</p>
                        <p className="text-[11px] text-white/40 mt-0.5">{timeAgo(n.time, now)}</p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {user ? (
            <>
              {/* Coins */}
              <span className="glass rounded-xl px-3 py-2 flex items-center gap-1.5 text-sm font-semibold">
                <Coins size={16} className="text-yellow" />
                <span className="text-yellow">{user.coins.toLocaleString()}</span>
              </span>

              {/* Avatar menu */}
              <div className="relative">
                <button
                  onClick={() => {
                    setProfileMenu((v) => !v)
                    sound.click()
                  }}
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${user.color} inline-flex items-center justify-center text-xs font-bold border-2 border-white/20 transition-transform hover:scale-105`}
                  aria-label="Profile menu"
                >
                  {user.name[0]}
                </button>
                {profileMenu && (
                  <div className="absolute right-0 top-12 w-56 glass-strong rounded-2xl overflow-hidden animate-scale-in z-50">
                    <div className="px-4 py-3 border-b border-white/8">
                      <p className="font-display font-bold text-sm">{user.name}</p>
                      <p className="text-xs text-white/45">{user.uid}</p>
                    </div>
                    {avatarMenu.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => {
                          setProfileMenu(false)
                          navigate(item.to)
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/75 hover:bg-white/8 hover:text-white transition-colors"
                      >
                        <item.icon size={16} className="text-white/40" />
                        {item.label}
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        setProfileMenu(false)
                        logout()
                        navigate('/')
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-pink hover:bg-pink/10 transition-colors border-t border-white/8"
                    >
                      <LogOut size={16} />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Button onClick={() => setAuthModal('register')} size="sm" className="!rounded-xl">
                Start Playing
              </Button>
              <Button onClick={() => setAuthModal('login')} variant="secondary" size="sm" className="!rounded-xl">
                <LogIn size={16} />
                Log in
              </Button>
            </>
          )}
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden md:hidden p-2.5 rounded-xl text-white hover:bg-white/8 transition-colors"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-[560px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-6 pt-2 space-y-1 bg-navy/90 backdrop-blur-xl">
          {/* Search */}
          <form onSubmit={submitSearch} className="relative mb-2">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search quizzes..."
              className="w-full glass rounded-xl pl-10 pr-3 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-cyan/50"
            />
          </form>

          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive ? 'text-white bg-white/10' : 'text-white/70 hover:bg-white/6 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div className="flex items-center gap-3 pt-3 mt-2 border-t border-white/8">
            {user ? (
              <>
                <Button to="/profile" onClick={() => setOpen(false)} className="flex-1">
                  <User size={18} />
                  Profile
                </Button>
                <Button
                  onClick={() => {
                    setOpen(false)
                    logout()
                    navigate('/')
                  }}
                  variant="secondary"
                  className="!rounded-xl"
                >
                  <LogOut size={18} />
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => {
                    setOpen(false)
                    setAuthModal('register')
                  }}
                  className="flex-1"
                >
                  <UserPlus size={18} />
                  Registration
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setOpen(false)
                    setAuthModal('login')
                  }}
                  className="!rounded-xl"
                >
                  <LogIn size={18} />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} />}
    </header>
  )
}
