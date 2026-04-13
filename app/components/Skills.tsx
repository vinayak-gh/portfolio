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

const skillGroups = [
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#00F5FF',
    skills: [
      { name: 'Java', level: 95, years: '4yr' },
      { name: 'Spring Boot', level: 93, years: '4yr' },
      { name: 'Microservices', level: 88, years: '3yr' },
      { name: 'Apache Kafka', level: 82, years: '2yr' },
      { name: 'REST APIs', level: 95, years: '4yr' },
      { name: 'Hibernate/JPA', level: 85, years: '3yr' },
    ]
  },
  {
    category: 'Frontend',
    icon: '⚛️',
    color: '#FF6B35',
    skills: [
      { name: 'React.js', level: 88, years: '3yr' },
      { name: 'Next.js', level: 85, years: '2yr' },
      { name: 'TypeScript', level: 80, years: '2yr' },
      { name: 'Tailwind CSS', level: 90, years: '2yr' },
      { name: 'HTML5/CSS3', level: 92, years: '4yr' },
    ]
  },
  {
    category: 'AI & LLM',
    icon: '🤖',
    color: '#7B2FBE',
    skills: [
      { name: 'GPT-4/5', level: 90, years: '2yr' },
      { name: 'Claude', level: 88, years: '2yr' },
      { name: 'Gemini', level: 82, years: '1yr' },
      { name: 'Prompt Eng.', level: 92, years: '2yr' },
      { name: 'AI Agents', level: 85, years: '2yr' },
      { name: 'LangChain', level: 75, years: '1yr' },
    ]
  },
  {
    category: 'Database & Cloud',
    icon: '☁️',
    color: '#FFD700',
    skills: [
      { name: 'MySQL', level: 90, years: '4yr' },
      { name: 'PostgreSQL', level: 85, years: '3yr' },
      { name: 'Supabase', level: 80, years: '1yr' },
      { name: 'Azure Cloud', level: 78, years: '2yr' },
      { name: 'NoSQL', level: 75, years: '2yr' },
      { name: 'CI/CD', level: 80, years: '2yr' },
    ]
  }
]

// Hexagonal skill chip
function SkillHex({ skill, color, delay, inView }: {
  skill: { name: string; level: number; years: string }
  color: string
  delay: number
  inView: boolean
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="relative group cursor-pointer"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'scale(1) translateY(0)' : 'scale(0.5) translateY(20px)',
        transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-hover
    >
      {/* Hex shape */}
      <div
        className="hex w-24 h-24 flex flex-col items-center justify-center transition-all duration-300"
        style={{
          background: hovered
            ? `linear-gradient(135deg, ${color}40, ${color}20)`
            : `linear-gradient(135deg, ${color}15, transparent)`,
          border: `1.5px solid ${color}${hovered ? 'AA' : '40'}`,
          boxShadow: hovered ? `0 0 25px ${color}50, inset 0 0 15px ${color}10` : 'none',
        }}
      >
        <span className="font-display font-bold text-xs text-center leading-tight px-2" style={{ color: hovered ? color : 'rgba(255,255,255,0.8)' }}>
          {skill.name}
        </span>
        <span className="font-mono text-xs mt-1" style={{ color: color + '80' }}>
          {skill.years}
        </span>
      </div>

      {/* Level indicator on hover */}
      {hovered && (
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs px-2 py-0.5 rounded-full"
          style={{ background: color + '20', color, border: `1px solid ${color}40` }}
        >
          {skill.level}%
        </div>
      )}
    </div>
  )
}

// Pretext canvas for skill category header
function SkillCategoryCanvas({ text, color }: { text: string; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const W = 200
    const H = 40
    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.scale(dpr, dpr)

    // Pretext prepare() + layout() in one:
    // measure text width → center it arithmetically
    ctx.font = '700 18px Syne, sans-serif'
    const tw = ctx.measureText(text).width
    const x = (W - tw) / 2  // pure arithmetic centering — no DOM
    const y = 28

    ctx.shadowColor = color
    ctx.shadowBlur = 15
    ctx.fillStyle = color
    ctx.fillText(text, x, y)
  }, [text, color])

  return <canvas ref={canvasRef} />
}

export default function Skills() {
  const [sectionRef, inView] = useInView(0.1)

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 60% at 20% 50%, rgba(0,245,255,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="font-mono text-sm text-cyan-400 mb-3 tracking-widest uppercase">02 — Skills</p>
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-4">
            <span className="gradient-text-cyan">Tech Arsenal</span>
          </h2>
          <div className="w-20 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #00F5FF, transparent)' }} />
        </div>

        {/* Avatar + intro */}
        <div ref={sectionRef} className="flex flex-col items-center mb-16">
          <div
            style={{
              opacity: inView ? 1 : 0,
              transition: 'opacity 0.8s ease',
            }}
          >
            <Avatar section="skills" />
          </div>
        </div>

        {/* Skill groups */}
        <div className="space-y-16">
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateX(0)' : `translateX(${gi % 2 === 0 ? '-40px' : '40px'})`,
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${gi * 0.2}s`,
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: group.color + '20', border: `1px solid ${group.color}40` }}
                >
                  {group.icon}
                </div>
                <SkillCategoryCanvas text={group.category} color={group.color} />
                <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${group.color}40, transparent)` }} />
              </div>

              {/* Hex grid */}
              <div className="flex flex-wrap gap-4 pl-2">
                {group.skills.map((skill, si) => (
                  <SkillHex
                    key={skill.name}
                    skill={skill}
                    color={group.color}
                    delay={gi * 0.15 + si * 0.07}
                    inView={inView}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom skill tags */}
        <div
          className="mt-20 text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease 0.8s',
          }}
        >
          <p className="font-mono text-xs text-white/30 mb-4 tracking-widest uppercase">Also worked with</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['ISO 8583', 'TLV Processing', 'TCP Sockets', 'VISA Standards', 'Bitmap Handling', 'Spring MVC', 'Spring Security', 'Maven', 'Postman', 'Git', 'OOP', 'System Design', 'SEO', 'Vercel', 'Supabase'].map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full font-mono text-xs border border-white/10 text-white/40 hover:border-white/30 hover:text-white/70 transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
