const stats = [
  { value: '3+', label: 'Services Offered' },
  { value: '100%', label: 'Commitment' },
  { value: '24/7', label: 'Support' },
  { value: '∞', label: 'Ambition' },
]

export default function Stats() {
  return (
    <section className="bg-black">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/[0.05]">
          {stats.map((s, i) => (
            <div key={i} className="bg-black/90 px-8 py-10 text-center hover:bg-violet-950/20 transition-colors duration-300 group">
              <p className="text-4xl font-serif font-medium text-white mb-2 group-hover:text-violet-300 transition-colors duration-300">{s.value}</p>
              <p className="text-white/25 text-xs tracking-widest uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
