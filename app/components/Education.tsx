'use client'
import { useEffect, useRef, useState } from 'react'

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

export default function Education() {
  const [ref, inView] = useInView()

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref}
          className="glass rounded-3xl p-8 border border-white/8 relative overflow-hidden"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* BG decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Icon */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
              style={{ background: 'rgba(255,215,0,0.12)', border: '1px solid rgba(255,215,0,0.3)', boxShadow: '0 0 20px rgba(255,215,0,0.1)' }}
            >
              🎓
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h3 className="font-display font-bold text-xl text-gold" style={{ color: '#FFD700' }}>
                  Bachelor of Technology — Mechanical Engineering
                </h3>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full" style={{ background: 'rgba(255,215,0,0.1)', color: '#FFD700', border: '1px solid rgba(255,215,0,0.2)' }}>
                  2021
                </span>
              </div>
              <p className="font-mono text-sm text-white/60 mb-4">Savitribai Phule Pune University, Pune, India</p>
              <p className="text-sm text-white/50 leading-relaxed max-w-2xl">
                Engineering background provides strong analytical and problem-solving foundations — directly applicable to system design, performance optimisation, and structured thinking in software architecture.
              </p>
            </div>

            {/* Self-taught badge */}
            <div
              className="text-center flex-shrink-0 glass rounded-2xl p-4 border border-cyan-500/20"
              style={{ minWidth: '140px' }}
            >
              <div className="text-2xl mb-1">🧠</div>
              <p className="font-mono text-xs text-white/50 mb-1">Also</p>
              <p className="font-display font-bold text-sm gradient-text-cyan">Self-Taught</p>
              <p className="font-mono text-xs text-white/30 mt-1">Java · AI · Web</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
