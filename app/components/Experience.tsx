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

const experiences = [
  {
    company: 'Sofrego Pvt Ltd',
    role: 'Software Developer',
    period: 'Dec 2023 – Present',
    location: 'Pune, India',
    color: '#00F5FF',
    icon: '🚛',
    projects: [
      {
        name: 'EYMS – Empty Yard Management System',
        domain: 'Logistics / Yard Automation',
        color: '#00F5FF',
        points: [
          'Designed scalable backend services using Java + Spring Boot for container allocation, scheduling & real-time yard tracking across multiple sites',
          'Integrated Apache Kafka for async inter-service messaging — improved throughput & reliability under peak operational load',
          'Deployed on Azure Cloud; participated in sprint planning, design reviews & performance benchmarking',
          'Translated complex logistics workflows into structured, testable backend modules',
        ],
        tech: ['Java', 'Spring Boot', 'Kafka', 'Azure', 'REST API', 'Agile'],
      },
      {
        name: 'ERP – Enterprise Resource Planning',
        domain: 'Manufacturing / Business Process Automation',
        color: '#39FF14',
        points: [
          'Built & maintained backend modules for HR, Inventory, Finance & Manufacturing using Java, Spring Boot, React.js & SQL',
          'Designed normalised relational DB schemas + optimised SQL queries — reduced data retrieval times significantly',
          'Integrated Kafka for event-driven real-time data sync across ERP modules',
          'Conducted unit & integration testing resulting in stable, production-ready releases with minimal defects',
        ],
        tech: ['Java', 'Spring Boot', 'React.js', 'SQL', 'Kafka', 'JPA/Hibernate'],
      },
    ]
  },
  {
    company: 'Opus Technologies',
    role: 'Software Developer',
    period: 'Dec 2021 – Dec 2023',
    location: 'Pune, India',
    color: '#FF6B35',
    icon: '💳',
    projects: [
      {
        name: 'Paysemble – Payment Message Transformation',
        domain: 'FinTech / Payment Processing',
        color: '#FF6B35',
        points: [
          'Implemented ISO 8583 and TLV message processing — VISA standards & Bitmap handling — for a secure middleware system managing payment format transformation',
          'Developed RESTful APIs using Spring Boot + Hibernate/JPA for high-volume financial transaction processing against MySQL & NoSQL',
          'Built a TCP socket communication layer for secure, low-latency real-time messaging between integrated financial systems',
          'Debugged and resolved critical production issues related to message format mismatches & data integrity failures',
        ],
        tech: ['Java', 'Spring Boot', 'ISO 8583', 'TLV', 'MySQL', 'NoSQL', 'TCP Sockets', 'Git'],
      },
    ]
  },
]

function ExperienceCard({ exp, index, inView }: { exp: typeof experiences[0]; index: number; inView: boolean }) {
  const [expanded, setExpanded] = useState(index === 0)

  return (
    <div
      className="relative"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateX(0)' : 'translateX(-50px)',
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.25}s`,
      }}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-6 flex items-center">
        <div
          className="w-5 h-5 rounded-full flex-shrink-0 z-10"
          style={{
            background: exp.color,
            boxShadow: `0 0 15px ${exp.color}`,
            border: '3px solid var(--void)',
          }}
        />
      </div>

      {/* Card */}
      <div className="ml-10">
        {/* Company header */}
        <div
          className="glass rounded-2xl p-6 mb-4 cursor-pointer transition-all duration-300 border hover:scale-[1.01]"
          style={{ borderColor: exp.color + '30' }}
          onClick={() => setExpanded(!expanded)}
          data-hover
          onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 30px ${exp.color}20`)}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-2xl">{exp.icon}</span>
                <h3 className="font-display font-bold text-xl" style={{ color: exp.color }}>{exp.company}</h3>
              </div>
              <p className="font-mono text-sm text-white/70 ml-10">{exp.role}</p>
              <div className="flex items-center gap-4 mt-2 ml-10">
                <span className="font-mono text-xs px-3 py-1 rounded-full" style={{ background: exp.color + '15', color: exp.color, border: `1px solid ${exp.color}30` }}>
                  {exp.period}
                </span>
                <span className="font-mono text-xs text-white/40">📍 {exp.location}</span>
              </div>
            </div>
            <div
              className="text-white/40 transition-transform duration-300"
              style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
            >
              ▼
            </div>
          </div>
        </div>

        {/* Projects */}
        {expanded && (
          <div className="space-y-4 ml-4">
            {exp.projects.map((project, pi) => (
              <div
                key={pi}
                className="glass rounded-2xl p-6 border"
                style={{
                  borderColor: project.color + '20',
                  animation: 'slideUp 0.5s ease forwards',
                  animationDelay: `${pi * 0.1}s`,
                }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: project.color }} />
                  <div>
                    <h4 className="font-display font-semibold text-base" style={{ color: project.color }}>{project.name}</h4>
                    <p className="font-mono text-xs text-white/40 mt-0.5">{project.domain}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {project.points.map((point, pti) => (
                    <li key={pti} className="flex gap-3 text-sm text-white/70">
                      <span className="text-xs mt-1" style={{ color: project.color }}>▸</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, ti) => (
                    <span key={ti} className="font-mono text-xs px-2.5 py-1 rounded-lg" style={{ background: project.color + '10', color: project.color, border: `1px solid ${project.color}25` }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Experience() {
  const [sectionRef, inView] = useInView()
  const [lineHeight, setLineHeight] = useState(0)

  useEffect(() => {
    if (inView) {
      let h = 0
      const interval = setInterval(() => {
        h += 5
        setLineHeight(Math.min(h, 100))
        if (h >= 100) clearInterval(interval)
      }, 20)
      return () => clearInterval(interval)
    }
  }, [inView])

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 60% at 90% 50%, rgba(123,47,190,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="font-mono text-sm text-electric mb-3 tracking-widest uppercase" style={{ color: '#7B2FBE' }}>03 — Experience</p>
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-4">
            <span style={{ background: 'linear-gradient(135deg, #7B2FBE, #00F5FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Work Journey
            </span>
          </h2>
          <div className="w-20 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #7B2FBE, transparent)' }} />
        </div>

        {/* Avatar */}
        <div className="flex justify-center mb-16">
          <Avatar section="experience" />
        </div>

        <div ref={sectionRef} className="relative">
          {/* Timeline vertical line */}
          <div
            className="absolute left-2.5 top-0 w-px transition-none"
            style={{
              height: `${lineHeight}%`,
              background: 'linear-gradient(to bottom, #00F5FF, #7B2FBE, #FF6B35)',
              boxShadow: '0 0 8px rgba(0,245,255,0.4)',
              transition: 'height 2s ease-out',
            }}
          />

          {/* Experience entries */}
          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <ExperienceCard key={i} exp={exp} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
