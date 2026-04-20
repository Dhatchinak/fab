export default function About() {
  return (
    <main className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-3xl mb-24">
          <p className="text-xs tracking-[0.25em] uppercase text-violet-400 mb-4">About Fablo</p>
          <h1 className="text-5xl md:text-6xl font-serif font-medium text-white leading-[1.1] mb-8">
            A studio built on<br />ambition and craft.
          </h1>
          <p className="text-white/30 text-lg leading-relaxed">
            Fablo is a digital product studio based in Trichy, Tamil Nadu. We design and develop mobile apps, websites, and web applications for startups and businesses — with a focus on quality, speed, and real results.
          </p>
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-24">
          <div className="border border-white/[0.07] rounded-2xl p-10">
            <p className="text-xs tracking-widest uppercase text-violet-400 mb-6">Our Story</p>
            <p className="text-white/40 text-sm leading-[2] mb-4">
              Fablo started with a simple belief — every business deserves a great digital product, regardless of their size or budget.
            </p>
            <p className="text-white/30 text-sm leading-[2]">
              We're a fresh studio, but we bring real skills, modern technology, and 100% dedication to every project we take on. Being new means we work harder — because every client is a chance to prove ourselves.
            </p>
          </div>
          <div className="border border-white/[0.07] rounded-2xl p-10">
            <p className="text-xs tracking-widest uppercase text-violet-400 mb-6">Our Mission</p>
            <p className="text-white/40 text-sm leading-[2] mb-4">
              To lay every client's vision into a product that looks great, works perfectly, and grows with their business.
            </p>
            <p className="text-white/30 text-sm leading-[2]">
              We believe great digital products shouldn't be reserved for big companies with big budgets. We make premium quality accessible — starting with you.
            </p>
          </div>
        </div>

        {/* Values */}
        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-white/20 mb-8">What drives us</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'Quality First', desc: 'We never ship something we\'re not proud of. Every detail matters.' },
              { title: 'Honest Work', desc: 'Clear timelines, fair pricing, and honest communication. Always.' },
              { title: 'Long-term Thinking', desc: 'We build products that last and relationships that grow.' },
            ].map((v, i) => (
              <div key={i} className="border border-white/[0.06] hover:border-violet-500/20 rounded-2xl p-8 transition-all duration-300 group">
                <div className="w-6 h-px bg-violet-500 mb-6 group-hover:w-10 transition-all duration-300" />
                <h3 className="text-white font-medium mb-2 text-sm">{v.title}</h3>
                <p className="text-white/25 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
