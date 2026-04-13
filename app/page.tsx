'use client'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import TravellingAvatar from './components/TravellingAvatar'
import { useEffect, useState } from 'react'

// Loading screen
function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState(0) // 0=loading, 1=done

  useEffect(() => {
    const messages = ['Initialising Java Spring Boot...', 'Loading AI models...', 'Compiling Pretext canvas...', 'Deploying to portfolio...']
    let p = 0
    const interval = setInterval(() => {
      p += Math.random() * 18 + 8
      setProgress(Math.min(p, 100))
      if (p >= 100) {
        clearInterval(interval)
        setPhase(1)
        setTimeout(onDone, 600)
      }
    }, 120)
    return () => clearInterval(interval)
  }, [])

  const msgIndex = Math.floor(progress / 25) % 4
  const messages = ['Initialising Java Spring Boot...', 'Loading AI models...', 'Compiling Pretext canvas...', 'Deploying to portfolio...']

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background: 'var(--void)',
        opacity: phase === 1 ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: phase === 1 ? 'none' : 'all',
      }}
    >
      {/* Logo */}
      <div className="mb-12 text-center">
        <div className="font-display font-bold text-6xl mb-2 gradient-text-cyan">KW</div>
        <div className="font-mono text-sm text-white/30">keshav.wadwale</div>
      </div>

      {/* Animated avatar */}
      <div className="mb-10" style={{ animation: 'float 2s ease-in-out infinite' }}>
        <svg width="70" height="85" viewBox="0 0 90 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="22" y="52" width="46" height="40" rx="10" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="1.5"/>
          <text x="31" y="70" fontFamily="monospace" fontSize="5" fill="#00F5FF" opacity="0.8">{"{ dev }"}</text>
          <rect x="6" y="55" width="16" height="8" rx="4" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="1.5"/>
          <circle cx="6" cy="59" r="4" fill="#F4C5A0" stroke="#FFD700" strokeWidth="1"/>
          <rect x="68" y="55" width="16" height="8" rx="4" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="1.5"/>
          <circle cx="84" cy="59" r="4" fill="#F4C5A0" stroke="#FFD700" strokeWidth="1"/>
          <rect x="28" y="88" width="14" height="18" rx="5" fill="#0F3460" stroke="#00F5FF" strokeWidth="1.5"/>
          <rect x="48" y="88" width="14" height="18" rx="5" fill="#0F3460" stroke="#00F5FF" strokeWidth="1.5"/>
          <ellipse cx="35" cy="106" rx="9" ry="4" fill="#FF6B35"/>
          <ellipse cx="55" cy="106" rx="9" ry="4" fill="#FF6B35"/>
          <rect x="39" y="44" width="12" height="10" rx="4" fill="#F4C5A0"/>
          <circle cx="45" cy="34" r="20" fill="#F4C5A0" stroke="#FFD700" strokeWidth="1.5"/>
          <path d="M26 26 Q28 10 45 8 Q62 10 64 26 Q60 18 45 16 Q30 18 26 26Z" fill="#1A0A00"/>
          <circle cx="37" cy="32" r="4" fill="white"/>
          <circle cx="53" cy="32" r="4" fill="white"/>
          <circle cx="38" cy="33" r="2.5" fill="#1A0A00"/>
          <circle cx="54" cy="33" r="2.5" fill="#1A0A00"/>
          <rect x="30" y="28" width="13" height="9" rx="3" fill="none" stroke="#00F5FF" strokeWidth="1.5" opacity="0.8"/>
          <rect x="47" y="28" width="13" height="9" rx="3" fill="none" stroke="#00F5FF" strokeWidth="1.5" opacity="0.8"/>
          <line x1="43" y1="32" x2="47" y2="32" stroke="#00F5FF" strokeWidth="1.5" opacity="0.8"/>
          <path d="M38 40 Q45 46 52 40" stroke="#C0622A" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        </svg>
      </div>

      {/* Progress bar */}
      <div className="w-64 mb-4">
        <div className="h-0.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #00F5FF, #7B2FBE)',
              boxShadow: '0 0 10px rgba(0,245,255,0.6)',
            }}
          />
        </div>
      </div>

      {/* Message */}
      <p className="font-mono text-xs text-white/30">{messages[msgIndex]}</p>
      <p className="font-mono text-xs text-cyan-500/50 mt-1">{Math.floor(progress)}%</p>
    </div>
  )
}

export default function Home() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.8s ease',
        }}
      >
        <Navigation />
        <TravellingAvatar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
      </div>
    </>
  )
}
