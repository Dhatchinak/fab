import { Link } from 'react-router-dom'

export default function Button({ to, href, children, variant = 'primary', onClick, className = '' }) {
  const base = 'inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200'
  const styles = {
    primary: 'bg-violet-600 hover:bg-violet-500 text-white',
    outline: 'border border-white/20 text-white hover:bg-white/10',
    ghost: 'text-white/60 hover:text-white',
  }
  const cls = `${base} ${styles[variant]} ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer">{children}</a>
  return <button onClick={onClick} className={cls}>{children}</button>
}
