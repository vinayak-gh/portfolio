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

// Pretext canvas for project title — measures width, centers arithmetically
function ProjectTitleCanvas({ title, color }: { title: string; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = window.devicePixelRatio || 1
    const W = canvas.offsetWidth || 280
    const H = 50
    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.scale(dpr, dpr)

    // Pretext: prepare() — measure font, cache
    ctx.font = '700 20px Syne, sans-serif'
    const tw = ctx.measureText(title).width
    const scale = Math.min(1, (W - 20) / tw)
    const fs = Math.floor(20 * scale)
    ctx.font = `700 ${fs}px Syne, sans-serif`

    // layout() — pure arithmetic y centering
    const x = 0
    const y = H / 2 + fs * 0.35

    ctx.shadowColor = color
    ctx.shadowBlur = 15
    ctx.fillStyle = color
    ctx.fillText(title, x, y)
  }, [title, color])
  return <canvas ref={canvasRef} className="w-full" style={{ height: '50px' }} />
}

const projects = [
  {
    name: 'Toolisky — Free Tools for India',
    shortName: 'Toolisky',
    emoji: '🛠️',
    color: '#FF6B35',
    gradient: 'linear-gradient(135deg, #FF6B35 0%, #FFD700 100%)',
    domain: 'Full-Stack SaaS Platform',
    stack: ['Next.js', 'Supabase', 'Tailwind CSS', 'Vercel', 'CI/CD', 'LLM Automation'],
    description: 'Independently designed, built, and launched a privacy-first, 100% free platform offering 25+ calculators and validators covering Indian income tax, salary, HRA, MSME government schemes, and education. No login required, no data stored.',
    highlights: [
      '25+ live calculators & validators',
      'LLM-powered admin system for content automation',
      'SEO-optimised with Next.js SSR/SSG',
      'Automated CI/CD pipeline on Vercel',
      'Mobile-first responsive design',
    ],
    link: 'https://toolisky.com',
    status: 'Live 🟢',
    type: 'Personal Project',
  },
  {
    name: 'EYMS – Empty Yard Management',
    shortName: 'EYMS',
    emoji: '🚛',
    color: '#00F5FF',
    gradient: 'linear-gradient(135deg, #00F5FF 0%, #7B2FBE 100%)',
    domain: 'Logistics / Enterprise',
    stack: ['Java', 'Spring Boot', 'Kafka', 'Azure', 'REST API'],
    description: 'Scalable backend system for container allocation, scheduling, and real-time yard tracking across multiple logistics sites. Handles peak operational loads with Kafka-based async messaging.',
    highlights: [
      'Real-time container tracking system',
      'Apache Kafka async messaging',
      'Azure Cloud deployment',
      'Multi-site logistics coordination',
    ],
    link: null,
    status: 'Production 🟢',
    type: 'Sofrego Pvt Ltd',
  },
  {
    name: 'Paysemble – Payment Gateway',
    shortName: 'Paysemble',
    emoji: '💳',
    color: '#7B2FBE',
    gradient: 'linear-gradient(135deg, #7B2FBE 0%, #FF2D78 100%)',
    domain: 'FinTech / Payment Processing',
    stack: ['Java', 'Spring Boot', 'ISO 8583', 'TLV', 'MySQL', 'TCP Sockets'],
    description: 'Secure middleware system managing payment format transformation using ISO 8583 & TLV processing, including VISA standards and Bitmap handling. Processes high-volume financial transactions with low-latency TCP communication.',
    highlights: [
      'ISO 8583 & TLV message processing',
      'VISA standards compliance',
      'TCP socket real-time messaging',
      'High-volume transaction processing',
    ],
    link: null,
    status: 'Production 🟢',
    type: 'Opus Technologies',
  },
  {
    name: 'ERP – Enterprise Resource Planning',
    shortName: 'ERP System',
    emoji: '🏭',
    color: '#39FF14',
    gradient: 'linear-gradient(135deg, #39FF14 0%, #00F5FF 100%)',
    domain: 'Manufacturing / Enterprise',
    stack: ['Java', 'Spring Boot', 'React.js', 'SQL', 'Kafka', 'Hibernate'],
    description: 'Fully integrated enterprise solution with HR, Inventory, Finance & Manufacturing modules. Normalised DB schemas with optimised SQL queries. Event-driven real-time data sync using Kafka.',
    highlights: [
      'HR, Inventory, Finance & Mfg modules',
      'Normalised schema + query optimisation',
      'Event-driven data sync with Kafka',
      'Comprehensive testing framework',
    ],
    link: null,
    status: 'Production 🟢',
    type: 'Sofrego Pvt Ltd',
  },
]

function ProjectCard({ project, index, inView }: { project: typeof projects[0]; index: number; inView: boolean }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className="relative cursor-pointer"
      style={{
        perspective: '1000px',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(60px)',
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`,
      }}
      onClick={() => setFlipped(!flipped)}
      data-hover
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          minHeight: '360px',
        }}
      >
        {/* Front */}
        <div
          className="glass rounded-3xl p-6 border absolute inset-0"
          style={{
            backfaceVisibility: 'hidden',
            borderColor: project.color + '30',
          }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 40px ${project.color}20`)}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
        >
          {/* Header gradient bar */}
          <div className="h-1 rounded-full mb-6" style={{ background: project.gradient }} />

          {/* Emoji + type */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">{project.emoji}</span>
            <div className="flex gap-2">
              <span className="font-mono text-xs px-2 py-0.5 rounded-full" style={{ background: project.color + '15', color: project.color }}>
                {project.type}
              </span>
              <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-white/5 text-white/40">
                {project.status}
              </span>
            </div>
          </div>

          {/* Pretext canvas title */}
          <div className="mb-2">
            <ProjectTitleCanvas title={project.shortName} color={project.color} />
          </div>

          <p className="font-mono text-xs text-white/40 mb-4">{project.domain}</p>

          <p className="text-sm text-white/70 leading-relaxed mb-6 line-clamp-3">{project.description}</p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((t, i) => (
              <span key={i} className="font-mono text-xs px-2.5 py-1 rounded-lg" style={{ background: project.color + '10', color: project.color, border: `1px solid ${project.color}25` }}>
                {t}
              </span>
            ))}
          </div>

          {/* Flip hint */}
          <div className="flex items-center justify-between">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                className="font-mono text-sm hover:underline transition-colors"
                style={{ color: project.color }}
                onClick={e => e.stopPropagation()}
              >
                Visit Site →
              </a>
            ) : <span />}
            <span className="font-mono text-xs text-white/20">Click to flip ↻</span>
          </div>
        </div>

        {/* Back */}
        <div
          className="glass rounded-3xl p-6 border absolute inset-0"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderColor: project.color + '30',
            background: `linear-gradient(135deg, ${project.color}08 0%, rgba(6,6,10,0.95) 100%)`,
          }}
        >
          <div className="h-1 rounded-full mb-6" style={{ background: project.gradient }} />
          
          <h3 className="font-display font-bold text-xl mb-6" style={{ color: project.color }}>
            Key Highlights
          </h3>

          <ul className="space-y-3 mb-8">
            {project.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm text-white/80"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span className="text-lg flex-shrink-0" style={{ color: project.color }}>◈</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-4 border-t border-white/5">
            <p className="font-mono text-xs text-white/30 mb-3">Domain: {project.domain}</p>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                className="inline-flex items-center gap-2 font-display font-bold text-sm px-4 py-2 rounded-full transition-all duration-300"
                style={{ background: project.gradient, color: '#0A0A0F' }}
                onClick={e => e.stopPropagation()}
              >
                🚀 Visit {project.shortName}
              </a>
            )}
          </div>

          <div className="absolute bottom-4 right-4 font-mono text-xs text-white/20">Click to flip ↻</div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [sectionRef, inView] = useInView()

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 80%, rgba(255,107,53,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="font-mono text-sm text-ember mb-3 tracking-widest uppercase">04 — Projects</p>
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-4">
            <span className="gradient-text-ember">What I've Built</span>
          </h2>
          <div className="w-20 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #FF6B35, transparent)' }} />
        </div>

        {/* Avatar */}
        <div className="flex justify-center mb-16">
          <Avatar section="projects" />
        </div>

        {/* Cards grid */}
        <div ref={sectionRef} className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* AI section */}
        <div
          className="mt-20 glass rounded-3xl p-8 border border-purple-500/20"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s ease 0.6s',
            background: 'linear-gradient(135deg, rgba(123,47,190,0.08) 0%, rgba(6,6,10,0.95) 100%)',
          }}
        >
          <div className="flex items-start gap-6">
            <div className="text-4xl">🤖</div>
            <div>
              <h3 className="font-display font-bold text-xl mb-2" style={{ color: '#7B2FBE' }}>
                AI & Automation Experience
              </h3>
              <p className="text-sm text-white/70 leading-relaxed mb-4">
                2+ years of hands-on AI experience — applying agentic workflows, multi-model decision-making, and prompt engineering to build real production-level automation.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: 'LLMs Used', items: ['GPT-4/5', 'Claude', 'Gemini'], color: '#7B2FBE' },
                  { label: 'Use Cases', items: ['Content Automation', 'SEO Generation', 'Code Acceleration'], color: '#FF2D78' },
                  { label: 'Concepts', items: ['AI Agents', 'Prompt Eng.', 'LangChain Patterns'], color: '#00F5FF' },
                ].map((group, gi) => (
                  <div key={gi} className="rounded-xl p-4 border" style={{ borderColor: group.color + '20', background: group.color + '08' }}>
                    <p className="font-mono text-xs text-white/40 mb-2">{group.label}</p>
                    {group.items.map((item, ii) => (
                      <div key={ii} className="flex items-center gap-2 text-sm text-white/70 mb-1">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: group.color }} />
                        {item}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
