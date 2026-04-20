import { Link } from 'react-router-dom'

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-xs tracking-[0.25em] uppercase text-violet-400 mb-4">Portfolio</p>
          <h1 className="text-5xl md:text-6xl font-serif font-medium text-white leading-tight">Our Work</h1>
        </div>

        {/* Empty state */}
        <div className="border border-white/[0.06] rounded-3xl p-20 text-center">
          <div className="w-16 h-16 rounded-2xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-2xl mx-auto mb-6">🚀</div>
          <h2 className="text-2xl font-serif font-medium text-white mb-4">Projects coming soon.</h2>
          <p className="text-white/25 text-sm leading-relaxed max-w-md mx-auto mb-8">
            We're a fresh studio currently working on our first client projects. Check back soon — or better yet, be our first project.
          </p>
          <Link to="/contact"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-8 py-3.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105">
            Start a Project →
          </Link>
        </div>
      </div>
    </main>
  )
}
