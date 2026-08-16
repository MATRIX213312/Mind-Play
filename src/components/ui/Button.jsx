import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-2xl font-display font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 active:scale-[0.97] select-none'

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

const variants = {
  primary: 'btn-gradient text-white glow-purple hover:btn-gradient-hover hover:glow-cyan',
  secondary: 'glass text-white hover:bg-white/10 hover:border-white/25',
  ghost: 'text-white/80 hover:text-white hover:bg-white/8',
  green: 'bg-gradient-to-r from-green to-[#16d9a0]/70 text-navy hover:shadow-[0_0_18px_rgba(22,217,160,0.3)] hover:-translate-y-0.5',
  pink: 'bg-gradient-to-r from-pink to-violet text-white hover:shadow-[0_0_18px_rgba(255,79,139,0.3)] hover:-translate-y-0.5',
}

export default function Button({ to, href, variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}
