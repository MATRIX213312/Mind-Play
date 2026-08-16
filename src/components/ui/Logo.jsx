import { Link } from 'react-router-dom'

export function LogoMark({ size = 40, className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mp-brainL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8B32FF" />
          <stop offset="1" stopColor="#B832FF" />
        </linearGradient>
        <linearGradient id="mp-brainR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16D9FF" />
          <stop offset="1" stopColor="#168CFF" />
        </linearGradient>
      </defs>
      <path
        d="M32 22c-2.5-7-10.5-8.5-15.5-4C10 22.5 10.5 32 16.5 35.5 12.5 41.5 17 49.5 23 47.5 23.5 53.5 30 55.5 32 51.5z"
        fill="url(#mp-brainL)"
      />
      <path
        d="M17 30c2.5-2 6-2.5 8-1M18 36c3-1.5 6.5-1 8.5 1M21 42c2.5 1.5 5.5 1 7.5-.5"
        fill="none"
        stroke="#E5B8FF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M32 22c2.5-7 10.5-8.5 15.5-4C54 22.5 53.5 32 47.5 35.5 51.5 41.5 47 49.5 41 47.5 40.5 53.5 34 55.5 32 51.5z"
        fill="url(#mp-brainR)"
      />
      <path
        d="M47 30c-2.5-2-6-2.5-8-1M46 36c-3-1.5-6.5-1-8.5 1M43 42c-2.5 1.5-5.5 1-7.5-.5"
        fill="none"
        stroke="#B8EFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path d="M29.5 27.5 41 34.5 29.5 41.5z" fill="#ffffff" stroke="#ffffff" strokeLinejoin="round" />
      <rect x="10" y="40" width="44" height="20" rx="9.5" fill="#071A3D" />
      <rect x="20.2" y="45.2" width="3.6" height="9.6" rx="1.2" fill="#ffffff" />
      <rect x="17.2" y="48.2" width="9.6" height="3.6" rx="1.2" fill="#ffffff" />
      <circle cx="46.5" cy="45.5" r="2.7" fill="#168CFF" />
      <circle cx="42.5" cy="49.5" r="2.7" fill="#FF4F8B" />
      <circle cx="46.5" cy="53.5" r="2.7" fill="#FFB52E" />
      <circle cx="50.5" cy="49.5" r="2.7" fill="#16D9A0" />
    </svg>
  )
}

export default function Logo({ size = 40, withText = true, to = '/', tagline = false }) {
  return (
    <Link to={to} className="flex items-center gap-2.5 shrink-0 group">
      <LogoMark size={size} className="transition-transform duration-300 group-hover:scale-105" />
      {withText && (
        <span className="leading-none">
          <span className="font-display font-bold tracking-tight text-lg md:text-xl block">
            <span className="text-white">Mind</span>
            <span className="bg-gradient-to-r from-purple to-electric bg-clip-text text-transparent">Play</span>
          </span>
          {tagline && (
            <span className="font-display text-[9px] font-semibold tracking-[0.28em] block mt-1">
              <span className="text-purple">PLAY</span>
              <span className="text-purple">.</span>{' '}
              <span className="text-electric">LEARN</span>
              <span className="text-electric">.</span>{' '}
              <span className="text-green">GROW</span>
              <span className="text-green">.</span>
            </span>
          )}
        </span>
      )}
    </Link>
  )
}
