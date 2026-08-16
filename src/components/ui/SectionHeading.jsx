export default function SectionHeading({ eyebrow, title, subtitle, center = true, className = '' }) {
  return (
    <div className={`${center ? 'text-center mx-auto' : ''} max-w-2xl mb-12 ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan mb-3">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-cyan" />
          {eyebrow}
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-cyan" />
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-white/60 text-lg">{subtitle}</p>}
    </div>
  )
}
