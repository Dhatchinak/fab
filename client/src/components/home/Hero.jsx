import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const ref = useRef()

  useEffect(() => {
    const el = ref.current
    let frame
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('mousemove', onMove)
    const animate = () => {
      if (el) el.style.background = `radial-gradient(600px at ${mouse.x}px ${mouse.y}px, rgba(124,58,237,0.07), transparent 80%)`
      frame = requestAnimationFrame(animate)
    }
    animate()
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(frame) }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div ref={ref} className="absolute inset-0 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black to-transparent z-10" />
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black to-transparent z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-violet-700/8 rounded-full blur-3xl" />

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto pt-24">
        <div className="inline-flex items-center gap-2.5 border border-violet-500/20 bg-violet-500/5 backdrop-blur text-violet-300 text-xs px-5 py-2.5 rounded-full mb-10 tracking-[0.18em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          Digital Product Studio · Trichy, India
        </div>

        <h1 className="text-6xl md:text-8xl font-serif font-medium text-white leading-[1.05] mb-6 tracking-tight">
          We Build Your<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">
            Vision Into Reality
          </span>
        </h1>

        <p className="text-white/40 text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed font-light">
          Mobile apps, websites & web apps — designed and built for startups and businesses who want the best.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Link to="/contact"
            className="group bg-violet-600 hover:bg-violet-500 text-white px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]">
            Start Your Project <span className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <Link to="/portfolio"
            className="border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white px-8 py-4 rounded-full text-sm font-medium transition-all duration-300">
            View Our Work
          </Link>
        </div>

        <div className="flex flex-col items-center gap-3">
          <p className="text-white/15 text-xs tracking-[0.2em] uppercase">Fresh Studio · Big Ambition</p>
          <div className="flex items-center gap-2">
            {['Apps','Websites','Web Apps'].map((s, i) => (
              <span key={i} className="text-xs border border-white/10 text-white/25 px-3 py-1.5 rounded-full">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <div className="w-px h-14 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
      </div>
    </section>
  )
}
