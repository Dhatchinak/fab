import { useState } from 'react'
import { Link } from 'react-router-dom'

const services = [
  {
    num: '01',
    icon: '📱',
    title: 'Mobile Apps',
    desc: 'Native-quality Android & iOS apps built with React Native or Flutter. Smooth, scalable, and ready for the App Store from day one.',
    tags: ['React Native', 'Flutter', 'Android', 'iOS'],
    accent: 'group-hover:border-violet-500/30',
    glow: 'from-violet-500/10 to-transparent',
  },
  {
    num: '02',
    icon: '🌐',
    title: 'Websites',
    desc: 'Fast, stunning, SEO-optimized websites that make your brand stand out. From landing pages to full business portals.',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'SEO'],
    accent: 'group-hover:border-fuchsia-500/30',
    glow: 'from-fuchsia-500/10 to-transparent',
  },
  {
    num: '03',
    icon: '💻',
    title: 'Web Apps',
    desc: 'Full-stack applications with powerful backends, real-time features, and clean interfaces built to grow with your business.',
    tags: ['MERN Stack', 'REST API', 'Auth', 'Cloud'],
    accent: 'group-hover:border-pink-500/30',
    glow: 'from-pink-500/10 to-transparent',
  },
]

export default function WhatWeDo() {
  const [hovered, setHovered] = useState(null)

  return (
    <section className="py-32 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-violet-400 mb-4">What We Build</p>
            <h2 className="text-5xl md:text-6xl font-serif font-medium text-white leading-[1.1]">
              Everything digital,<br />done right.
            </h2>
          </div>
          <Link to="/services" className="self-start text-sm text-white/30 hover:text-white border border-white/10 hover:border-white/20 px-5 py-2.5 rounded-full transition-all duration-300">
            All Services →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <div key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`group relative border border-white/[0.07] ${s.accent} rounded-2xl p-8 transition-all duration-500 overflow-hidden ${hovered === i ? '-translate-y-1' : ''}`}>
              <div className={`absolute inset-0 bg-gradient-to-b ${s.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <span className="text-3xl">{s.icon}</span>
                  <span className="text-5xl font-serif text-white/[0.04] group-hover:text-white/10 transition-colors duration-300 leading-none">{s.num}</span>
                </div>
                <h3 className="text-lg font-medium text-white mb-3">{s.title}</h3>
                <p className="text-white/35 text-sm leading-relaxed mb-8">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map(t => (
                    <span key={t} className="text-xs border border-white/[0.07] group-hover:border-white/15 text-white/25 group-hover:text-white/45 px-3 py-1 rounded-full transition-all duration-300">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
