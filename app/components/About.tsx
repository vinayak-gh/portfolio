'use client'
import { useEffect, useRef, useState } from 'react'
import Avatar from './Avatar'

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView] as const
}

function CountUp({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView()
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / 60
    const interval = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(interval) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(interval)
  }, [inView, target])
  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

// Pretext-style canvas for about text — measures and renders paragraph with glow
function AboutTextCanvas({ text }: { text: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ref, inView] = useInView()

  useEffect(() => {
    if (!inView) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const W = canvas.offsetWidth || 600
    const lineH = 28
    const fontSize = 16
    const maxWidth = W - 40

    // Pretext prepare() equivalent: measure and segment
    ctx.font = `400 ${fontSize}px DM Sans, sans-serif`
    const words = text.split(' ')
    const lines: string[] = []
    let current = ''
    for (const word of words) {
      const test = current ? current + ' ' + word : word
      // Pretext: pure canvas measurement, no DOM
      if (ctx.measureText(test).width > maxWidth) {
        if (current) lines.push(current)
        current = word
      } else {
        current = test
      }
    }
    if (current) lines.push(current)

    // layout() equivalent: compute height = lines.length * lineH
    const H = lines.length * lineH + 40
    canvas.height = H * dpr
    canvas.style.height = H + 'px'
    canvas.width = W * dpr
    canvas.style.width = W + 'px'
    ctx.scale(dpr, dpr)

    let revealed = 0
    let raf: number

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      ctx.font = `400 ${fontSize}px DM Sans, sans-serif`
      ctx.fillStyle = 'rgba(232,232,240,0.85)'

      // layoutWithLines() equivalent: render each line at arithmetic y position
      let charSoFar = 0
      for (let i = 0; i < lines.length; i++) {
        const y = 24 + i * lineH
        const lineText = lines[i]
        const lineCharsToShow = Math.max(0, revealed - charSoFar)
        const display = lineText.slice(0, lineCharsToShow)
        if (display.length > 0) ctx.fillText(display, 20, y)
        charSoFar += lineText.length + 1
      }

      revealed = Math.min(revealed + 3, text.length)
      if (revealed < text.length) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [inView, text])

  return (
    <div ref={ref} className="w-full">
      <canvas ref={canvasRef} className="w-full" />
    </div>
  )
}

export default function About() {
  const [sectionRef, inView] = useInView()

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(255,107,53,0.05) 0%, transparent 70%)' }} />
      
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="font-mono text-sm text-ember mb-3 tracking-widest uppercase">01 — About Me</p>
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-4">
            <span className="gradient-text-ember">The Story</span>
          </h2>
          <div className="w-20 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #FF6B35, transparent)' }} />
        </div>

        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Avatar side */}
          <div
            className="flex flex-col items-center lg:items-start"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(-50px)',
              transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <Avatar section="about" />

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-sm">
              {[
                { label: 'Years Experience', value: 4, suffix: '+', color: '#00F5FF' },
                { label: 'Projects Shipped', value: 10, suffix: '+', color: '#FF6B35' },
                { label: 'Tools on Toolisky', value: 25, suffix: '+', color: '#FFD700' },
                { label: 'AI Models Worked With', value: 3, suffix: '', color: '#7B2FBE' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="glass rounded-2xl p-4 text-center border transition-all duration-500 hover:scale-105"
                  style={{
                    borderColor: stat.color + '30',
                    transitionDelay: `${i * 0.1}s`,
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(20px)',
                    transition: `all 0.6s ease ${0.3 + i * 0.1}s`,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 20px ${stat.color}30`)}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div className="font-display font-bold text-3xl mb-1" style={{ color: stat.color }}>
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="font-mono text-xs text-white/50">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Text side */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(50px)',
              transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
            }}
          >
            {/* Pretext-rendered paragraph */}
            <AboutTextCanvas text="I'm a Java Full Stack Developer with 4+ years of professional experience, based in Pune, India. I build scalable backend systems, RESTful APIs, and end-to-end web applications across fintech, logistics, manufacturing, and enterprise domains." />
            
            <div className="mt-4">
              <AboutTextCanvas text="With 2+ years of hands-on AI experience, I integrate LLMs (GPT-4/5, Claude, Gemini) into real products — from internal automation tools to content pipelines. I independently built and launched Toolisky, a live platform serving Indian users with 25+ free calculators and validators." />
            </div>

            {/* Tech domains */}
            <div className="mt-8 space-y-4">
              {[
                { label: 'Backend Engineering', tech: 'Spring Boot · Microservices · Kafka · REST', icon: '⚙️', pct: 95 },
                { label: 'Frontend Development', tech: 'React · Next.js · Tailwind', icon: '⚛️', pct: 85 },
                { label: 'AI & LLM Integration', tech: 'GPT-4/5 · Claude · Gemini · Agents', icon: '🤖', pct: 88 },
                { label: 'Cloud & DevOps', tech: 'Azure · CI/CD · Git · Docker', icon: '☁️', pct: 78 },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateX(0)' : 'translateX(30px)',
                    transition: `all 0.6s ease ${0.5 + i * 0.12}s`,
                  }}
                >
                  <div className="flex justify-between mb-1.5">
                    <span className="font-mono text-sm text-white/80">{item.icon} {item.label}</span>
                    <span className="font-mono text-xs text-cyan-400">{item.pct}%</span>
                  </div>
                  <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div
                      className="absolute left-0 top-0 h-full rounded-full transition-all duration-1000"
                      style={{
                        width: inView ? `${item.pct}%` : '0%',
                        background: `linear-gradient(90deg, #00F5FF, #7B2FBE)`,
                        transitionDelay: `${0.7 + i * 0.15}s`,
                        boxShadow: '0 0 10px rgba(0,245,255,0.5)',
                      }}
                    />
                  </div>
                  <p className="font-mono text-xs text-white/30 mt-1">{item.tech}</p>
                </div>
              ))}
            </div>

            {/* Location + contact */}
            <div className="flex gap-4 mt-8">
              <div className="flex items-center gap-2 font-mono text-sm text-white/50">
                <span>📍</span> Pune, India
              </div>
              <div className="flex items-center gap-2 font-mono text-sm text-white/50">
                <span>🌐</span>
                <a href="https://toolisky.com" className="text-ember hover:text-ember/80 transition-colors" target="_blank">toolisky.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
