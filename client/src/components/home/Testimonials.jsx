export default function Testimonials() {
  return (
    <section className="py-32 bg-black border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">

          {/* Left */}
          <div className="md:w-1/2">
            <p className="text-xs tracking-[0.25em] uppercase text-violet-400 mb-4">Our Promise</p>
            <h2 className="text-5xl md:text-6xl font-serif font-medium text-white leading-[1.1] mb-6">
              We're new.<br />Not inexperienced.
            </h2>
            <p className="text-white/30 text-base leading-relaxed mb-8">
              Fablo is a fresh studio — but we bring real skills, modern tools, and genuine passion to every project. We don't have 100 clients yet. But the ones we work with will get 100% of our effort.
            </p>
            <div className="flex flex-col gap-4">
              {[
                'Built with the latest tech — React, Flutter, Node.js',
                'Every project treated like our first and most important',
                'Direct communication — no middlemen, no delays',
              ].map((p, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-violet-400 mt-0.5 text-xs">✦</span>
                  <p className="text-white/40 text-sm leading-relaxed">{p}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Offer card */}
          <div className="md:w-1/2">
            <div className="relative border border-violet-500/15 rounded-3xl p-10 bg-gradient-to-br from-violet-950/30 to-black overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
              <p className="text-xs tracking-[0.2em] uppercase text-violet-400 mb-6">Launch Offer</p>
              <h3 className="text-3xl font-serif font-medium text-white mb-4 leading-tight">
                Be one of our<br />first clients.
              </h3>
              <p className="text-white/30 text-sm leading-relaxed mb-8">
                We're offering our first few clients special pricing. Get a premium product at a startup-friendly price — and help us build our portfolio together.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {['Discounted pricing for early clients', 'Full dedication to your project', 'Free 3-month post-launch support'].map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full border border-violet-500/40 bg-violet-500/10 flex items-center justify-center text-violet-400 text-xs">✓</span>
                    <p className="text-white/50 text-sm">{f}</p>
                  </div>
                ))}
              </div>
              <a href="https://wa.me/919360309620?text=Hi Fablo! I'm interested in your launch offer."
                target="_blank" rel="noreferrer"
                className="group inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-3.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-[0_0_25px_rgba(124,58,237,0.4)]">
                Claim This Offer
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
