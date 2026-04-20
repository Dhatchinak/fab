import { Link } from 'react-router-dom'

const pages = ['Home', 'Services', 'Portfolio', 'About', 'Contact']
const services = ['Mobile Apps', 'Websites', 'Web Apps']

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">

          {/* Brand — wide */}
          <div className="md:col-span-5">
            <Link to="/" className="text-2xl font-serif tracking-[0.15em] uppercase text-white mb-5 inline-block">
              Fab<span className="text-violet-400">l</span>o
            </Link>
            <p className="text-white/25 text-sm leading-relaxed max-w-xs mb-6">
              A fresh digital product studio from Trichy — building mobile apps, websites & web apps with precision and passion.
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a href="mailto:dhatchina033@gmail.com"
                className="flex items-center gap-3 text-white/30 hover:text-white transition-colors duration-200 group">
                <span className="text-violet-400/50 group-hover:text-violet-400 text-xs transition-colors">✉</span>
                dhatchina033@gmail.com
              </a>
              <a href="https://wa.me/919360309620" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 text-white/30 hover:text-white transition-colors duration-200 group">
                <span className="text-violet-400/50 group-hover:text-violet-400 text-xs transition-colors">◎</span>
                +91 93603 09620
              </a>
              <p className="flex items-center gap-3 text-white/20">
                <span className="text-violet-400/40 text-xs">◈</span>
                Trichy, Tamil Nadu, India
              </p>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.2em] uppercase text-white/15 mb-6">Pages</p>
            <div className="flex flex-col gap-3">
              {pages.map(p => (
                <Link key={p} to={p === 'Home' ? '/' : `/${p.toLowerCase()}`}
                  className="text-sm text-white/25 hover:text-white transition-colors duration-200">{p}</Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.2em] uppercase text-white/15 mb-6">Services</p>
            <div className="flex flex-col gap-3">
              {services.map(s => (
                <Link key={s} to="/services"
                  className="text-sm text-white/25 hover:text-white transition-colors duration-200">{s}</Link>
              ))}
            </div>
            <div className="mt-8">
              <p className="text-xs tracking-[0.2em] uppercase text-white/15 mb-4">Quick Contact</p>
              <a href="https://wa.me/919360309620?text=Hi Fablo! I have a project in mind."
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/20 text-violet-300 text-xs px-4 py-2.5 rounded-full transition-all duration-300">
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/12 text-xs">&copy; {new Date().getFullYear()} Fablo. All rights reserved.</p>
          <p className="text-white/12 text-xs">Crafted with passion in Trichy, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  )
}
