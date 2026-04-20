import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="py-32 bg-black">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden border border-violet-500/10 bg-gradient-to-br from-violet-950/30 via-black to-fuchsia-950/15 p-16 md:p-24 text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-fuchsia-500/20 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <p className="text-xs tracking-[0.25em] uppercase text-violet-400 mb-6">Let's Build Together</p>
            <h2 className="text-5xl md:text-6xl font-serif font-medium text-white mb-6 leading-tight">
              Your idea deserves<br />to be built right.
            </h2>
            <p className="text-white/25 text-lg mb-12 max-w-md mx-auto leading-relaxed">
              Tell us what you need. We'll build it with everything we have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact"
                className="group bg-violet-600 hover:bg-violet-500 text-white px-10 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(124,58,237,0.4)]">
                Start Your Project <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <a href="https://wa.me/919360309620" target="_blank" rel="noreferrer"
                className="border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white px-10 py-4 rounded-full text-sm font-medium transition-all duration-300">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
