const COLORS = ['#16D9FF', '#8B32FF', '#FF4F8B', '#16D9A0', '#FFB52E', '#168CFF', '#B832FF']

// Precomputed at module scope (runs once at import, not during render)
const PIECES = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 2.2,
  duration: 2.6 + Math.random() * 1.8,
  size: 6 + Math.random() * 8,
  color: COLORS[i % COLORS.length],
  rotate: Math.random() * 360,
  radius: Math.random() * 8,
}))

export default function Confetti({ count = 90 }) {
  const pieces = PIECES.slice(0, count)

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 animate-confetti"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.55,
            backgroundColor: p.color,
            borderRadius: `${p.radius}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}
