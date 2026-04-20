import { useState } from 'react'
import toast from 'react-hot-toast'
import { submitContact } from '../utils/api'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await submitContact(form)
      toast.success('Message sent! We\'ll get back to you soon.')
      setForm({ name: '', email: '', phone: '', service: '', message: '' })
    } catch {
      toast.error('Something went wrong. Try WhatsApp instead.')
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16">
          <p className="text-xs tracking-[0.25em] uppercase text-violet-400 mb-4">Get In Touch</p>
          <h1 className="text-5xl md:text-6xl font-serif font-medium text-white leading-tight">
            Let's build something<br />great together.
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={submit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs tracking-widest uppercase text-white/25 mb-2 block">Name</label>
                  <input name="name" value={form.name} onChange={handle} required
                    placeholder="Your name"
                    className="w-full bg-white/[0.03] border border-white/[0.08] hover:border-white/15 focus:border-violet-500/50 text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors duration-200 placeholder-white/15" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-white/25 mb-2 block">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handle} required
                    placeholder="your@email.com"
                    className="w-full bg-white/[0.03] border border-white/[0.08] hover:border-white/15 focus:border-violet-500/50 text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors duration-200 placeholder-white/15" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs tracking-widest uppercase text-white/25 mb-2 block">Phone</label>
                  <input name="phone" value={form.phone} onChange={handle}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-white/[0.03] border border-white/[0.08] hover:border-white/15 focus:border-violet-500/50 text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors duration-200 placeholder-white/15" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-white/25 mb-2 block">Service</label>
                  <select name="service" value={form.service} onChange={handle}
                    className="w-full bg-white/[0.03] border border-white/[0.08] hover:border-white/15 focus:border-violet-500/50 text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors duration-200 appearance-none">
                    <option value="" className="bg-black">Select service</option>
                    <option value="mobile-app" className="bg-black">Mobile App</option>
                    <option value="website" className="bg-black">Website</option>
                    <option value="web-app" className="bg-black">Web App</option>
                    <option value="other" className="bg-black">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-white/25 mb-2 block">Message</label>
                <textarea name="message" value={form.message} onChange={handle} required rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full bg-white/[0.03] border border-white/[0.08] hover:border-white/15 focus:border-violet-500/50 text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors duration-200 placeholder-white/15 resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="group self-start bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]">
                {loading ? 'Sending...' : (<>Send Message <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span></>)}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {[
              { label: 'Email', value: 'dhatchina033@gmail.com', href: 'mailto:dhatchina033@gmail.com', icon: '✉' },
              { label: 'WhatsApp', value: '+91 93603 09620', href: 'https://wa.me/919360309620', icon: '◎' },
              { label: 'Location', value: 'Trichy, Tamil Nadu, India', href: null, icon: '◈' },
            ].map((c, i) => (
              <div key={i} className="border border-white/[0.07] rounded-2xl p-6 hover:border-violet-500/20 hover:bg-violet-950/10 transition-all duration-300">
                <p className="text-xs tracking-widest uppercase text-white/20 mb-3">{c.label}</p>
                {c.href ? (
                  <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                    className="text-white/60 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="text-violet-400">{c.icon}</span> {c.value}
                  </a>
                ) : (
                  <p className="text-white/40 text-sm flex items-center gap-2">
                    <span className="text-violet-400">{c.icon}</span> {c.value}
                  </p>
                )}
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a href="https://wa.me/919360309620?text=Hi Fablo! I want to discuss a project."
              target="_blank" rel="noreferrer"
              className="group border border-violet-500/15 bg-violet-600/5 hover:bg-violet-600/10 rounded-2xl p-6 transition-all duration-300 hover:border-violet-500/30">
              <p className="text-white font-medium text-sm mb-1">Prefer to chat? 💬</p>
              <p className="text-white/30 text-xs leading-relaxed">Message us on WhatsApp — we typically reply within minutes.</p>
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
