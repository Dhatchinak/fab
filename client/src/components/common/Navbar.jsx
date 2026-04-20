import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../../utils/constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-black/80 backdrop-blur-xl border-b border-white/[0.06] py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-serif font-medium tracking-[0.15em] text-white uppercase">
          Fab<span className="text-violet-400">l</span>o
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link key={link.path} to={link.path}
              className={`px-4 py-2 rounded-full text-sm tracking-wide transition-all duration-200 ${
                location.pathname === link.path
                  ? 'text-white bg-white/10'
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link to="/contact"
          className="hidden md:inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]">
          Start a Project
        </Link>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5">
          <span className={`block w-5 h-px bg-white transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[3px]' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[3px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ${menuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="bg-black/95 backdrop-blur-xl border-t border-white/[0.06] px-6 py-6 flex flex-col gap-1">
          {NAV_LINKS.map(link => (
            <Link key={link.path} to={link.path}
              className={`px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                location.pathname === link.path ? 'text-white bg-white/10' : 'text-white/40'
              }`}>
              {link.label}
            </Link>
          ))}
          <Link to="/contact" className="mt-3 bg-violet-600 text-white text-sm px-5 py-3 rounded-full text-center">
            Start a Project
          </Link>
        </div>
      </div>
    </nav>
  )
}
