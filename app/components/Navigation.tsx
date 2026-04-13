'use client'
import { useState, useEffect } from 'react'

const navItems = [
  { id: 'hero', label: 'Home', symbol: '⌂' },
  { id: 'about', label: 'About', symbol: '◈' },
  { id: 'skills', label: 'Skills', symbol: '⟡' },
  { id: 'experience', label: 'Work', symbol: '⬡' },
  { id: 'projects', label: 'Projects', symbol: '◎' },
  { id: 'contact', label: 'Contact', symbol: '✉' },
]

export default function Navigation() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = navItems.map(n => document.getElementById(n.id))
      for (let i = sections.length - 1; i >= 0; i--) {
        const s = sections[i]
        if (s && window.scrollY >= s.offsetTop - 200) {
          setActive(navItems[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(6,6,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,245,255,0.1)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="font-display font-bold text-xl tracking-tight">
          <span className="gradient-text-cyan">KW</span>
          <span className="text-white/30 ml-2 font-mono text-sm">{'</dev>'}</span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-hover
              className="relative px-4 py-2 font-mono text-sm transition-all duration-300 group"
              style={{
                color: active === item.id ? '#00F5FF' : 'rgba(255,255,255,0.5)',
                animationDelay: `${i * 0.1}s`,
              }}
              onClick={() => setActive(item.id)}
            >
              <span className="group-hover:text-cyan-400 transition-colors">
                {item.symbol} {item.label}
              </span>
              {active === item.id && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400"
                  style={{ boxShadow: '0 0 8px #00F5FF' }}
                />
              )}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="mailto:wadwalekeshav9@gmail.com"
          data-hover
          className="hidden md:flex items-center gap-2 px-4 py-2 border border-cyan-500/50 rounded-full font-mono text-xs text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 hover:border-cyan-400"
          style={{ boxShadow: 'none' }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(0,245,255,0.2)')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
        >
          <span className="animate-pulse w-2 h-2 rounded-full bg-neon inline-block"/>
          Available for Work
        </a>
      </div>
    </nav>
  )
}
