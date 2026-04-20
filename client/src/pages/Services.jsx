import { Link } from 'react-router-dom'

const services = [
  {
    num: '01', icon: '📱', title: 'Mobile Apps',
    desc: 'We build high-quality Android and iOS apps using React Native and Flutter. Fast, beautiful, and ready for the App Store and Play Store.',
    features: ['Android & iOS', 'React Native / Flutter', 'UI/UX Design', 'App Store Deployment', 'Push Notifications', 'API Integration'],
  },
  {
    num: '02', icon: '🌐', title: 'Websites',
    desc: 'From landing pages to full business websites — we build fast, SEO-ready, and visually stunning sites that make your brand shine.',
    features: ['React / Next.js', 'SEO Optimized', 'Mobile Responsive', 'CMS Integration', 'Performance Focused', 'Custom Design'],
  },
  {
    num: '03', icon: '💻', title: 'Web Apps',
    desc: 'Full-stack web applications built with MERN stack. Dashboards, portals, SaaS tools — we handle everything from design to deployment.',
    features: ['MERN Stack', 'Authentication', 'Admin Dashboard', 'REST API', 'Database Design', 'Cloud Deployment'],
  },
]

export default function Services() {
  return (
    <main className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-20">
          <p className="text-xs tracking-[0.25em] uppercase text-violet-400 mb-4">Our Services</p>
          <h1 className="text-5xl md:text-6xl font-serif font-medium text-white leading-tight">
            Everything digital,<br />done right.
          </h1>
        </div>

        <div className="flex flex-col gap-4">
          {services.map((s, i) => (
            <div key={i} className="group border border-white/[0.07] hover:border-violet-500/20 rounded-2xl p-10 hover:bg-violet-950/5 transition-all duration-500">
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="flex items-center gap-4 md:w-64 flex-shrink-0">
                  <span className="text-3xl">{s.icon}</span>
                  <div>
                    <p className="text-white/15 text-xs mb-1">{s.num}</p>
                    <h2 className="text-white font-medium text-lg">{s.title}</h2>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-white/35 text-sm leading-relaxed mb-6">{s.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.features.map(f => (
                      <span key={f} className="text-xs border border-white/[0.07] group-hover:border-white/15 text-white/25 group-hover:text-white/45 px-3 py-1.5 rounded-full transition-all duration-300">{f}</span>
                    ))}
                  </div>
                </div>
                <Link to="/contact"
                  className="self-start md:self-center flex-shrink-0 text-xs border border-white/10 hover:border-violet-500/30 text-white/30 hover:text-violet-300 px-5 py-2.5 rounded-full transition-all duration-300">
                  Get Quote →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 border border-violet-500/10 rounded-2xl p-10 text-center bg-violet-950/10">
          <h3 className="text-2xl font-serif font-medium text-white mb-3">Not sure what you need?</h3>
          <p className="text-white/30 text-sm mb-6">Tell us your idea and we'll figure out the best solution together.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-8 py-3.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105">
            Talk to Us →
          </Link>
        </div>
      </div>
    </main>
  )
}
