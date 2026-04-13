'use client'
import { useEffect, useRef, useState } from 'react'
import Avatar from './Avatar'

// Stars background
function Stars() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: 2 + Math.random() * 4,
    delay: Math.random() * 5,
  }))
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map(star => (
        <div
          key={star.id}
          className="star absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size + 'px',
            height: star.size + 'px',
            '--duration': star.duration + 's',
            '--delay': star.delay + 's',
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

// Floating tech particles
function TechParticles() {
  const items = ['Java', 'Spring', 'React', 'AI', 'Kafka', 'Next.js', 'Python', 'GPT', 'Docker', 'SQL']
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {items.map((item, i) => (
        <div
          key={i}
          className="absolute font-mono text-xs opacity-20 animate-particle"
          style={{
            left: `${10 + (i * 8.5) % 80}%`,
            top: `${20 + (i * 13) % 60}%`,
            color: ['#00F5FF', '#FF6B35', '#7B2FBE', '#FFD700', '#39FF14'][i % 5],
            '--duration': (5 + i * 0.7) + 's',
            '--delay': (i * 0.8) + 's',
          } as React.CSSProperties}
        >
          {item}
        </div>
      ))}
    </div>
  )
}

// Grid background
function GridBg() {
  return (
    <div
      className="absolute inset-0 opacity-5"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,245,255,0.5) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,245,255,0.5) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />
  )
}

// Pretext-powered animated canvas title
function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [phase, setPhase] = useState(0) // 0 = typing name, 1 = done

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const W = canvas.offsetWidth || 800
    const H = 200
    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.scale(dpr, dpr)

    const name = 'KESHAV WADWALE'
    const subtitle = 'Java Full Stack Developer  ·  AI Builder'

    let charCount = 0
    let frame = 0
    let raf: number

    const draw = () => {
      frame++
      ctx.clearRect(0, 0, W, H)

      // — Pretext-style text layout —
      // 1. Measure font metrics with Canvas (same as Pretext's prepare())
      const fontSize = Math.min(72, W / 9)
      ctx.font = `800 ${fontSize}px Syne, sans-serif`
      const nameWidth = ctx.measureText(name).width
      const nameX = (W - nameWidth) / 2  // pure arithmetic centering

      // 2. layout() equivalent: compute y positions arithmetically
      const nameY = 90
      const subFontSize = Math.min(18, W / 30)
      ctx.font = `400 ${subFontSize}px JetBrains Mono, monospace`
      const subWidth = ctx.measureText(subtitle).width
      const subX = (W - subWidth) / 2
      const subY = nameY + fontSize * 0.3 + 45

      // Render name with typewriter
      const displayName = name.slice(0, charCount)
      ctx.font = `800 ${fontSize}px Syne, sans-serif`

      // Outer glow
      ctx.save()
      ctx.shadowColor = '#00F5FF'
      ctx.shadowBlur = 30
      ctx.fillStyle = '#00F5FF'
      ctx.fillText(displayName, nameX, nameY)
      ctx.restore()

      // Inner sharp
      ctx.save()
      ctx.fillStyle = '#FFFFFF'
      ctx.fillText(displayName, nameX, nameY)
      ctx.restore()

      // Cursor
      if (charCount < name.length) {
        const cursorX = nameX + ctx.measureText(displayName).width + 4
        if (frame % 30 < 15) {
          ctx.fillStyle = '#00F5FF'
          ctx.fillRect(cursorX, nameY - fontSize * 0.8, fontSize * 0.06 + 2, fontSize * 0.9)
        }
        if (frame % 3 === 0) charCount++
      } else {
        setPhase(1)
        // Render subtitle
        ctx.font = `400 ${subFontSize}px JetBrains Mono, monospace`
        ctx.save()
        ctx.shadowColor = '#FF6B35'
        ctx.shadowBlur = 15
        ctx.fillStyle = '#FF6B35'
        ctx.globalAlpha = Math.min(1, (charCount - name.length) * 0.1 + 0.1)
        ctx.fillText(subtitle, subX, subY)
        ctx.restore()

        // Decorative line under name
        const lineY = nameY + 10
        const progress = Math.min(1, (frame - name.length * 3) * 0.02)
        const lineW = nameWidth * progress
        const lineX = nameX + (nameWidth - lineW) / 2
        ctx.save()
        ctx.strokeStyle = '#FF6B35'
        ctx.lineWidth = 2
        ctx.shadowColor = '#FF6B35'
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.moveTo(lineX, lineY)
        ctx.lineTo(lineX + lineW, lineY)
        ctx.stroke()
        ctx.restore()

        charCount = Math.min(charCount + 1, name.length + 100)
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full"
      style={{ height: '200px' }}
    />
  )
}

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setTimeout(() => setMounted(true), 300)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden noise">
      {/* Background layers */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(123,47,190,0.12) 0%, rgba(0,245,255,0.06) 50%, transparent 100%)' }} />
      <GridBg />
      <Stars />
      <TechParticles />

      {/* Animated orbit rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[200, 320, 440].map((r, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-cyan-500/10"
            style={{
              width: r + 'px',
              height: r + 'px',
              animation: `spin ${10 + i * 5}s linear ${i % 2 === 0 ? '' : 'reverse'} infinite`,
            }}
          >
            <div
              className="absolute w-2 h-2 rounded-full bg-cyan-400"
              style={{
                top: '-4px',
                left: '50%',
                transform: 'translateX(-50%)',
                boxShadow: '0 0 8px #00F5FF',
              }}
            />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Avatar entrance */}
        <div
          className="flex justify-center mb-8"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(-80px)',
            transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <Avatar section="hero" />
        </div>

        {/* Pretext-powered canvas title */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'scale(1)' : 'scale(0.8)',
            transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
          }}
        >
          <HeroCanvas />
        </div>

        {/* Role badges */}
        <div
          className="flex flex-wrap justify-center gap-3 mt-6 mb-10"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease 1.2s',
          }}
        >
          {['☕ Java Spring Boot', '⚛️ React / Next.js', '🤖 AI & LLM', '☁️ Azure Cloud', '⚡ Apache Kafka'].map((badge, i) => (
            <span
              key={i}
              className="px-4 py-1.5 rounded-full font-mono text-xs border transition-all duration-300 hover:scale-105"
              style={{
                borderColor: ['#00F5FF', '#FF6B35', '#7B2FBE', '#FFD700', '#39FF14'][i % 5] + '60',
                color: ['#00F5FF', '#FF6B35', '#7B2FBE', '#FFD700', '#39FF14'][i % 5],
                background: ['#00F5FF', '#FF6B35', '#7B2FBE', '#FFD700', '#39FF14'][i % 5] + '10',
                transitionDelay: `${i * 0.1 + 1.4}s`,
              }}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div
          className="flex flex-wrap justify-center gap-4"
          style={{
            opacity: mounted ? 1 : 0,
            transition: 'opacity 0.8s ease 1.8s',
          }}
        >
          <a
            href="#projects"
            data-hover
            className="group relative px-8 py-3.5 rounded-full font-display font-bold text-sm overflow-hidden transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #00F5FF, #7B2FBE)', color: '#0A0A0F' }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 40px rgba(0,245,255,0.5)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
          >
            <span className="relative z-10">View My Work →</span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity" />
          </a>
          <a
            href="https://toolisky.com"
            target="_blank"
            data-hover
            className="px-8 py-3.5 rounded-full font-display font-bold text-sm border border-ember text-ember hover:bg-ember/10 transition-all duration-300"
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 30px rgba(255,107,53,0.3)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
          >
            🚀 Visit Toolisky
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
          style={{ animation: 'float 2s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-cyan-400">scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-cyan-400 to-transparent" />
          <div className="w-4 h-4 border border-cyan-400 rotate-45" style={{ boxShadow: '0 0 8px #00F5FF' }} />
        </div>
      </div>

      {/* Scan line effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,245,255,0.1) 2px, rgba(0,245,255,0.1) 4px)',
        }}
      />
    </section>
  )
}
