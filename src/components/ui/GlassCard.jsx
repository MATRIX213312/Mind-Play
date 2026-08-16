export default function GlassCard({ children, className = '', hover = true, ...rest }) {
  return (
    <div
      className={`glass rounded-3xl ${hover ? 'transition-all duration-300 hover:bg-white/8 hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_24px_60px_-20px_rgba(139,50,255,0.35)]' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
