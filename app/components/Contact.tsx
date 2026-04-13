'use client'
import { useEffect, useRef, useState } from 'react'
import Avatar from './Avatar'

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView] as const
}

// Pretext canvas for "Let's Connect" header
function ContactHeaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = window.devicePixelRatio || 1
    const W = canvas.offsetWidth || 600
    const H = 100
    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.scale(dpr, dpr)

    const text = "Let's Connect"
    // Pretext prepare(): measure font via canvas
    ctx.font = `800 64px Syne, sans-serif`
    const tw = ctx.measureText(text).width
    const scale = Math.min(1, (W - 40) / tw)
    const fs = Math.floor(64 * scale)
    ctx.font = `800 ${fs}px Syne, sans-serif`
    // layout(): pure arithmetic x centering
    const x = (W - ctx.measureText(text).width) / 2
    const y = H * 0.7

    let revealed = 0
    let raf: number
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      const display = text.slice(0, revealed)
      // Gradient fill
      const grad = ctx.createLinearGradient(x, 0, x + ctx.measureText(text).width, 0)
      grad.addColorStop(0, '#00F5FF')
      grad.addColorStop(1, '#7B2FBE')
      ctx.shadowColor = '#00F5FF'
      ctx.shadowBlur = 20
      ctx.fillStyle = grad
      ctx.fillText(display, x, y)
      if (revealed < text.length) {
        revealed++
        raf = requestAnimationFrame(draw)
      }
    }
    setTimeout(() => { raf = requestAnimationFrame(draw) }, 300)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={canvasRef} className="w-full" style={{ height: '100px' }} />
}

const contactLinks = [
  { label: 'Email', value: 'wadwalekeshav9@gmail.com', icon: '✉️', href: 'mailto:wadwalekeshav9@gmail.com', color: '#00F5FF' },
  { label: 'Phone', value: '+91 9284134608', icon: '📱', href: 'tel:+919284134608', color: '#FF6B35' },
  { label: 'Website', value: 'toolisky.com', icon: '🌐', href: 'https://toolisky.com', color: '#7B2FBE' },
  { label: 'Location', value: 'Pune, India', icon: '📍', href: null, color: '#FFD700' },
]

export default function Contact() {
  const [sectionRef, inView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [focused, setFocused] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailto = `mailto:wadwalekeshav9@gmail.com?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`
    window.open(mailto, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(0,245,255,0.07) 0%, transparent 70%)' }} />
      
      {/* Grid */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,245,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="font-mono text-sm text-cyan-400 mb-3 tracking-widest uppercase">05 — Contact</p>
          <ContactHeaderCanvas />
          <div className="w-20 h-0.5 mx-auto mt-4" style={{ background: 'linear-gradient(90deg, transparent, #00F5FF, transparent)' }} />
          <p className="font-mono text-sm text-white/40 mt-4">Open to new opportunities · Remote friendly · Pune, India</p>
        </div>

        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-16">
          {/* Left: Avatar + links */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(-50px)',
              transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="flex justify-center lg:justify-start mb-10">
              <Avatar section="contact" />
            </div>

            {/* Contact cards */}
            <div className="space-y-4">
              {contactLinks.map((link, i) => (
                <div
                  key={i}
                  className="group glass rounded-2xl p-4 border transition-all duration-300"
                  style={{
                    borderColor: link.color + '25',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateX(0)' : 'translateX(-30px)',
                    transition: `all 0.6s ease ${0.2 + i * 0.1}s`,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 25px ${link.color}20`)}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  {link.href ? (
                    <a href={link.href} target={link.href.startsWith('http') ? '_blank' : '_self'} className="flex items-center gap-4" data-hover>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: link.color + '15', border: `1px solid ${link.color}30` }}>
                        {link.icon}
                      </div>
                      <div>
                        <p className="font-mono text-xs text-white/40 mb-0.5">{link.label}</p>
                        <p className="font-mono text-sm group-hover:text-white transition-colors" style={{ color: link.color }}>{link.value}</p>
                      </div>
                      <span className="ml-auto text-white/20 group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: link.color + '15', border: `1px solid ${link.color}30` }}>
                        {link.icon}
                      </div>
                      <div>
                        <p className="font-mono text-xs text-white/40 mb-0.5">{link.label}</p>
                        <p className="font-mono text-sm" style={{ color: link.color }}>{link.value}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Availability badge */}
            <div
              className="mt-8 glass rounded-2xl p-5 border border-neon/20"
              style={{
                opacity: inView ? 1 : 0,
                transition: 'opacity 0.8s ease 0.6s',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-neon animate-pulse" style={{ boxShadow: '0 0 10px #39FF14' }} />
                <span className="font-display font-bold text-sm" style={{ color: '#39FF14' }}>Available for Work</span>
              </div>
              <p className="font-mono text-xs text-white/50 leading-relaxed">
                Open to full-time roles, contract work, and exciting startup opportunities. Especially interested in AI-first products, fintech, or high-scale distributed systems.
              </p>
            </div>
          </div>

          {/* Right: Contact form */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(50px)',
              transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
            }}
          >
            <div className="glass rounded-3xl p-8 border border-cyan-500/15">
              <h3 className="font-display font-bold text-2xl mb-2 gradient-text-cyan">Send a Message</h3>
              <p className="font-mono text-xs text-white/30 mb-8">Opens your mail client with the message pre-filled.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="font-mono text-xs text-white/40 mb-2 block">Your Name</label>
                  <div
                    className="relative rounded-xl border transition-all duration-300"
                    style={{
                      borderColor: focused === 'name' ? '#00F5FF60' : 'rgba(255,255,255,0.08)',
                      boxShadow: focused === 'name' ? '0 0 20px rgba(0,245,255,0.1)' : 'none',
                    }}
                  >
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="John Doe"
                      required
                      className="w-full bg-transparent px-4 py-3 font-mono text-sm text-white placeholder-white/20 outline-none rounded-xl"
                    />
                    {focused === 'name' && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="font-mono text-xs text-white/40 mb-2 block">Your Email</label>
                  <div
                    className="relative rounded-xl border transition-all duration-300"
                    style={{
                      borderColor: focused === 'email' ? '#FF6B3560' : 'rgba(255,255,255,0.08)',
                      boxShadow: focused === 'email' ? '0 0 20px rgba(255,107,53,0.1)' : 'none',
                    }}
                  >
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="john@company.com"
                      required
                      className="w-full bg-transparent px-4 py-3 font-mono text-sm text-white placeholder-white/20 outline-none rounded-xl"
                    />
                    {focused === 'email' && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ember animate-pulse" />
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="font-mono text-xs text-white/40 mb-2 block">Message</label>
                  <div
                    className="relative rounded-xl border transition-all duration-300"
                    style={{
                      borderColor: focused === 'message' ? '#7B2FBE60' : 'rgba(255,255,255,0.08)',
                      boxShadow: focused === 'message' ? '0 0 20px rgba(123,47,190,0.1)' : 'none',
                    }}
                  >
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      placeholder="Hi Keshav, I'd love to discuss a Java/AI opportunity..."
                      required
                      rows={5}
                      className="w-full bg-transparent px-4 py-3 font-mono text-sm text-white placeholder-white/20 outline-none rounded-xl resize-none"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  data-hover
                  className="w-full py-4 rounded-xl font-display font-bold text-sm transition-all duration-300 relative overflow-hidden"
                  style={{
                    background: sent
                      ? 'linear-gradient(135deg, #39FF14, #00F5FF)'
                      : 'linear-gradient(135deg, #00F5FF, #7B2FBE)',
                    color: '#0A0A0F',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 40px rgba(0,245,255,0.4)')}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  {sent ? '✅ Message Ready! Check your mail app' : '🚀 Send Message'}
                  {/* Scan line on hover */}
                  <div className="absolute top-0 left-0 w-full h-full opacity-0 hover:opacity-100 transition-opacity"
                    style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)', animation: 'scan 1.5s linear infinite' }}
                  />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="mt-24 text-center"
          style={{
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.8s ease 0.8s',
          }}
        >
          <div className="w-full h-px mb-8" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.3), transparent)' }} />
          <p className="font-mono text-xs text-white/20">
            Built by Keshav Wadwale · Java Full Stack Developer · AI Builder · Pune, India
          </p>
          <p className="font-mono text-xs text-white/10 mt-2">
            Powered by Next.js · Tailwind CSS · @chenglou/pretext · Canvas API
          </p>
        </div>
      </div>
    </section>
  )
}
