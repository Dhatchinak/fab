import { useEffect, useRef } from 'react'

const reasons = [
  { icon: '✦', title: 'Fresh Perspective', desc: 'As a new studio, we bring fresh ideas and modern approaches to every project we take on.' },
  { icon: '◎', title: 'On-Time Delivery', desc: 'We treat every deadline as a commitment. Your timeline is always respected.' },
  { icon: '◈', title: 'Client-First Always', desc: 'Your vision drives everything. We listen before we build, always.' },
  { icon: '◉', title: 'Full Support', desc: 'We stay with you well after launch. Your success is our success.' },
  { icon: '◇', title: 'Transparent Pricing', desc: 'No surprises. Clear quotes and honest communication from start to finish.' },
  { icon: '⬡', title: 'Modern Tech Stack', desc: 'We build using the latest, most powerful technologies the industry offers.' },
]

export default function WhyUs() {
  const ref = useRef()

  useEffect(() => {
    const cards = ref.current?.querySelectorAll('.why-card')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const idx = parseInt(e.target.dataset.idx)
          setTimeout(() => {
            e.target.style.opacity = '1'
            e.target.style.transform = 'translateY(0)'
          }, idx * 70)
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.1 })
    cards?.forEach(c => obs.observe(c))
    return () => obs.disconnect()
  }, [])

  return (
    <section className="py-32 bg-black border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 mb-20">
          <div className="md:w-1/2">
            <p className="text-xs tracking-[0.25em] uppercase text-violet-400 mb-4">Why Fablo</p>
            <h2 className="text-5xl md:text-6xl font-serif font-medium text-white leading-[1.1]">
              Built different.<br />Built for you.
            </h2>
          </div>
          <div className="md:w-1/2 flex items-end">
            <p className="text-white/25 text-base leading-relaxed">
              We're a fresh studio from Trichy with big ambitions. We work harder, care more, and deliver better — because every project is a chance to prove ourselves.
            </p>
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((r, i) => (
            <div key={i} data-idx={i}
              className="why-card group border border-white/[0.06] hover:border-violet-500/20 rounded-2xl p-8 hover:bg-violet-950/10 transition-colors duration-500"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease, background-color 0.5s ease, border-color 0.5s ease' }}>
              <p className="text-violet-400/40 text-xl mb-5 group-hover:text-violet-400/80 transition-colors duration-300">{r.icon}</p>
              <h3 className="text-white font-medium text-sm mb-2">{r.title}</h3>
              <p className="text-white/25 text-sm leading-relaxed group-hover:text-white/45 transition-colors duration-300">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
