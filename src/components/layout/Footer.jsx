import { Link } from 'react-router-dom'
import { Globe, MessageCircle, Send, AtSign } from 'lucide-react'
import Logo from '../ui/Logo'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Play', to: '/play' },
      { label: 'Create Quiz', to: '/create' },
      { label: 'Join Game', to: '/join' },
      { label: 'Leaderboard', to: '/leaderboard' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Categories', to: '/play' },
      { label: 'My Profile', to: '/profile' },
      { label: 'How it works', to: '/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/' },
      { label: 'Blog', to: '/' },
      { label: 'Contact', to: '/' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/8 bg-navy/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <Logo size={42} />
            <p className="mt-4 text-white/55 text-sm max-w-xs leading-relaxed">
              Turn knowledge into an exciting game. Create quizzes, challenge your friends and learn through
              competition.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Globe, MessageCircle, Send, AtSign].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/8 transition-all"
                  aria-label="Social link"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm mb-4 text-white/90">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/50 hover:text-cyan transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} MindPlay. All rights reserved.</p>
          <p className="font-display text-xs font-semibold tracking-[0.3em] text-white/40">
            PLAY<span className="text-cyan">.</span> LEARN<span className="text-cyan">.</span> GROW<span className="text-cyan">.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
