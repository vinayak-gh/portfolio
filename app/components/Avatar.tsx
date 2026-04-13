'use client'
import { useEffect, useRef, useState } from 'react'

interface AvatarProps {
  section: string
  className?: string
  flipped?: boolean
}

const sectionMessages: Record<string, string[]> = {
  hero: ["Hi! I'm Keshav! 👋", "Java Full Stack Dev + AI Builder!", "Let me show you around! 🚀"],
  about: ["4+ years building cool stuff!", "From fintech to logistics! 💡", "I love solving hard problems!"],
  skills: ["Check out my skills! ⚡", "Spring Boot is my superpower!", "AI? Yeah, I do that too! 🤖"],
  experience: ["Here's my journey! 📈", "Kafka, Azure, Spring Boot!", "Real production systems!"],
  projects: ["I built Toolisky! 🛠️", "25+ tools for India! 🇮🇳", "Live at toolisky.com!"],
  contact: ["Let's connect! 📬", "Open to great opportunities!", "Hire me? 😄"],
}

export default function Avatar({ section, className = '', flipped = false }: AvatarProps) {
  const [msgIdx, setMsgIdx] = useState(0)
  const [showBubble, setShowBubble] = useState(true)
  const [typing, setTyping] = useState(true)
  const [displayedText, setDisplayedText] = useState('')
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const messages = sectionMessages[section] || sectionMessages.hero
  const currentMsg = messages[msgIdx]

  useEffect(() => {
    setMsgIdx(0)
    setShowBubble(true)
  }, [section])

  useEffect(() => {
    setDisplayedText('')
    setTyping(true)
    let i = 0
    const typeInterval = setInterval(() => {
      if (i < currentMsg.length) {
        setDisplayedText(currentMsg.slice(0, i + 1))
        i++
      } else {
        setTyping(false)
        clearInterval(typeInterval)
        setTimeout(() => {
          setMsgIdx(prev => (prev + 1) % messages.length)
        }, 2200)
      }
    }, 45)
    return () => clearInterval(typeInterval)
  }, [msgIdx, section])

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`} style={{ transform: flipped ? 'scaleX(-1)' : 'none' }}>
      {/* Speech bubble */}
      <div
        className="speech-bubble mb-3 glass rounded-2xl px-4 py-2 border border-cyan-500/30 max-w-[180px] min-w-[160px]"
        style={{
          filter: 'drop-shadow(0 0 10px rgba(0,245,255,0.2))',
          transform: flipped ? 'scaleX(-1)' : 'none',
        }}
      >
        <p className="text-xs font-mono text-cyan-200 leading-relaxed">
          {displayedText}
          {typing && <span className="animate-blink text-cyan-400">|</span>}
        </p>
      </div>

      {/* Avatar SVG */}
      <div className="animate-float relative" style={{ animationDuration: '3.5s' }}>
        <svg width="90" height="110" viewBox="0 0 90 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Glow effect */}
          <defs>
            <radialGradient id="bodyGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00F5FF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00F5FF" stopOpacity="0" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Shadow glow */}
          <ellipse cx="45" cy="108" rx="25" ry="5" fill="rgba(0,245,255,0.15)" />

          {/* Body / hoodie */}
          <rect x="22" y="52" width="46" height="40" rx="10" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="1.5" filter="url(#glow)" />
          
          {/* Hoodie detail - collar */}
          <path d="M35 52 Q45 60 55 52" stroke="#00F5FF" strokeWidth="1" fill="none" opacity="0.6"/>
          
          {/* Code on hoodie */}
          <text x="31" y="70" fontFamily="monospace" fontSize="5" fill="#00F5FF" opacity="0.8">{"{ dev }"}</text>
          <text x="34" y="78" fontFamily="monospace" fontSize="4" fill="#7B2FBE" opacity="0.9">{"AI + ☕"}</text>

          {/* Left arm (animated pointing) */}
          <g style={{ transformOrigin: '22px 60px' }}>
            <rect x="6" y="55" width="16" height="8" rx="4" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="1.5"/>
            {/* Hand */}
            <circle cx="6" cy="59" r="4" fill="#F4C5A0" stroke="#FFD700" strokeWidth="1"/>
            {/* Pointing finger */}
            <line x1="3" y1="56" x2="-2" y2="51" stroke="#F4C5A0" strokeWidth="2" strokeLinecap="round"/>
          </g>

          {/* Right arm */}
          <rect x="68" y="55" width="16" height="8" rx="4" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="1.5"/>
          <circle cx="84" cy="59" r="4" fill="#F4C5A0" stroke="#FFD700" strokeWidth="1"/>

          {/* Legs */}
          <rect x="28" y="88" width="14" height="18" rx="5" fill="#0F3460" stroke="#00F5FF" strokeWidth="1.5"/>
          <rect x="48" y="88" width="14" height="18" rx="5" fill="#0F3460" stroke="#00F5FF" strokeWidth="1.5"/>
          
          {/* Shoes */}
          <ellipse cx="35" cy="106" rx="9" ry="4" fill="#FF6B35"/>
          <ellipse cx="55" cy="106" rx="9" ry="4" fill="#FF6B35"/>

          {/* Neck */}
          <rect x="39" y="44" width="12" height="10" rx="4" fill="#F4C5A0"/>

          {/* Head */}
          <circle cx="45" cy="34" r="20" fill="#F4C5A0" stroke="#FFD700" strokeWidth="1.5" filter="url(#glow)"/>
          
          {/* Hair */}
          <path d="M26 26 Q28 10 45 8 Q62 10 64 26 Q60 18 45 16 Q30 18 26 26Z" fill="#1A0A00"/>
          {/* Hair spikes */}
          <path d="M40 8 Q38 2 42 5" stroke="#1A0A00" strokeWidth="3" strokeLinecap="round"/>
          <path d="M45 6 Q43 0 47 4" stroke="#1A0A00" strokeWidth="3" strokeLinecap="round"/>
          <path d="M50 8 Q52 2 48 5" stroke="#1A0A00" strokeWidth="3" strokeLinecap="round"/>

          {/* Eyes */}
          <circle cx="37" cy="32" r="4" fill="white"/>
          <circle cx="53" cy="32" r="4" fill="white"/>
          <circle cx="38" cy="33" r="2.5" fill="#1A0A00"/>
          <circle cx="54" cy="33" r="2.5" fill="#1A0A00"/>
          {/* Eye shine */}
          <circle cx="39" cy="32" r="1" fill="white" opacity="0.9"/>
          <circle cx="55" cy="32" r="1" fill="white" opacity="0.9"/>

          {/* Eyebrows */}
          <path d="M33 27 Q37 25 41 27" stroke="#1A0A00" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M49 27 Q53 25 57 27" stroke="#1A0A00" strokeWidth="1.5" strokeLinecap="round" fill="none"/>

          {/* Smile */}
          <path d="M38 40 Q45 46 52 40" stroke="#C0622A" strokeWidth="1.5" strokeLinecap="round" fill="none"/>

          {/* Glasses */}
          <rect x="30" y="28" width="13" height="9" rx="3" fill="none" stroke="#00F5FF" strokeWidth="1.5" opacity="0.8"/>
          <rect x="47" y="28" width="13" height="9" rx="3" fill="none" stroke="#00F5FF" strokeWidth="1.5" opacity="0.8"/>
          <line x1="43" y1="32" x2="47" y2="32" stroke="#00F5FF" strokeWidth="1.5" opacity="0.8"/>
          
          {/* Laptop in hand / floating */}
          <g transform="translate(58, 65)">
            <rect x="0" y="0" width="20" height="14" rx="2" fill="#0D1B2A" stroke="#00F5FF" strokeWidth="1"/>
            <rect x="1" y="1" width="18" height="10" rx="1" fill="#0A0A0F"/>
            {/* Screen content */}
            <text x="3" y="7" fontFamily="monospace" fontSize="3.5" fill="#00F5FF">{"</>"}</text>
            <rect x="0" y="14" width="20" height="2" rx="1" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="0.5"/>
          </g>

          {/* Floating code particles around avatar */}
          <text x="0" y="20" fontFamily="monospace" fontSize="5" fill="#00F5FF" opacity="0.5"
            style={{ animation: 'float 4s ease-in-out 0.5s infinite' }}>{"{"}</text>
          <text x="80" y="40" fontFamily="monospace" fontSize="5" fill="#7B2FBE" opacity="0.5"
            style={{ animation: 'float 3s ease-in-out 1s infinite' }}>{"}"}</text>
          <text x="75" y="15" fontFamily="monospace" fontSize="4" fill="#FFD700" opacity="0.4">{"☕"}</text>
          <text x="5" y="80" fontFamily="monospace" fontSize="4" fill="#FF6B35" opacity="0.4">{"AI"}</text>
        </svg>
      </div>
    </div>
  )
}
