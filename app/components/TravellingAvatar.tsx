'use client'
import { useEffect, useMemo, useRef, useState } from 'react'

const MAX_SPEED = 1.6
const ACCEL = 0.06
const BRAKE = 0.14
const REACTION_MIN = 300
const REACTION_MAX = 800
const ARRIVE_RADIUS = 10
const SIGNAL_RADIUS = 180
const SIGNAL_MIN = 0.22
const SIGNAL_STABLE_MS = 140
const EXPLAIN_MS = 3200
const PRE_EXPLAIN_PAUSE_MS = 260
const AVATAR_SOURCES = ['/developer-character.png', '/character.png', '/avatar.png']

interface Point {
  x: number
  y: number
}

interface Signal {
  id: string
  text: string
  strength: number
  point: Point
}

interface AnimationStep {
  targetId: string
  action: 'observe' | 'decide' | 'walk' | 'explain'
  duration: string
  easing: string
  delay: string
}

type CharState = 'idle' | 'observing' | 'deciding' | 'walking' | 'explaining'

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export default function TravellingAvatar() {
  const [visible, setVisible] = useState(false)
  const [position, setPosition] = useState<Point>({ x: -100, y: -100 })
  const [direction, setDirection] = useState<'left' | 'right'>('right')
  const [actionState, setActionState] = useState<CharState>('idle')
  const [headTurn, setHeadTurn] = useState<'none' | 'left' | 'right'>('none')
  const [explanationText, setExplanationText] = useState('')
  const [steps, setSteps] = useState<AnimationStep[]>([])
  const [useFallbackSvg, setUseFallbackSvg] = useState(false)
  const [avatarSrcIndex, setAvatarSrcIndex] = useState(0)

  const stateRef = useRef<CharState>('idle')
  const posRef = useRef<Point>({ x: 100, y: 100 })
  const velRef = useRef<Point>({ x: 0, y: 0 })
  const targetRef = useRef<Signal | null>(null)
  const pendingSignalRef = useRef<Signal | null>(null)
  const queuedSignalRef = useRef<Signal | null>(null)
  const hoverStartRef = useRef(new Map<string, number>())
  const stableCandidateRef = useRef<{ signal: Signal; since: number } | null>(null)
  const signalElsRef = useRef<HTMLElement[]>([])
  const rafRef = useRef<number>()
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const transitionState = (next: CharState) => {
    stateRef.current = next
    setActionState(next)
  }

  const commitSteps = (signal: Signal) => {
    setSteps([
      { targetId: signal.id, action: 'observe', duration: '120-200ms', easing: 'linear', delay: '0ms' },
      { targetId: signal.id, action: 'decide', duration: '300-800ms', easing: 'ease-out', delay: 'human reaction' },
      { targetId: signal.id, action: 'walk', duration: 'distance-based', easing: 'ease-in-out', delay: '0ms' },
      { targetId: signal.id, action: 'explain', duration: `${EXPLAIN_MS}ms`, easing: 'ease-in', delay: `${PRE_EXPLAIN_PAUSE_MS}ms` },
    ])
  }

  useEffect(() => {
    if (typeof window === 'undefined') return

    posRef.current = { x: window.innerWidth / 2, y: window.innerHeight * 0.66 }
    setPosition(posRef.current)
    setVisible(true)

    const collectSignalElements = () => {
      const selector = 'h1, h2, h3, p, a, button, li, [data-signal]'
      signalElsRef.current = Array.from(document.querySelectorAll(selector)).filter((el): el is HTMLElement => {
        if (!(el instanceof HTMLElement)) return false
        const text = el.innerText?.trim() || ''
        return text.length > 5
      })
    }

    const evaluateSignals = (cursor: Point) => {
      const now = performance.now()
      let strongest: Signal | null = null

      for (const el of signalElsRef.current) {
        const rect = el.getBoundingClientRect()
        if (rect.width < 10 || rect.height < 10) continue

        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const dx = centerX - cursor.x
        const dy = centerY - cursor.y
        const dist = Math.hypot(dx, dy)

        if (dist > SIGNAL_RADIUS) {
          hoverStartRef.current.delete(el.dataset.signalId || el.id || `${centerX}:${centerY}`)
          continue
        }

        const id = el.dataset.signalId || el.id || `${Math.round(centerX)}-${Math.round(centerY)}`
        const hoverStart = hoverStartRef.current.get(id) ?? now
        hoverStartRef.current.set(id, hoverStart)

        const proximity = clamp(1 - dist / SIGNAL_RADIUS, 0, 1)
        const dwell = clamp((now - hoverStart) / 900, 0, 1)
        const strength = proximity * 0.75 + dwell * 0.25
        if (strength < SIGNAL_MIN) continue

        const signal: Signal = {
          id,
          text: el.innerText.trim().slice(0, 52),
          strength,
          point: {
            x: clamp(centerX, 50, window.innerWidth - 50),
            y: clamp(rect.top - 70, 50, window.innerHeight - 60),
          },
        }

        if (!strongest || signal.strength > strongest.strength) strongest = signal
      }

      if (!strongest) {
        stableCandidateRef.current = null
        pendingSignalRef.current = null
        return
      }

      const current = stableCandidateRef.current
      if (!current || current.signal.id !== strongest.id) {
        stableCandidateRef.current = { signal: strongest, since: now }
        return
      }

      if (now - current.since >= SIGNAL_STABLE_MS) {
        pendingSignalRef.current = strongest
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      evaluateSignals({ x: e.clientX, y: e.clientY })

      if (stateRef.current === 'walking' || stateRef.current === 'explaining') {
        if (pendingSignalRef.current) queuedSignalRef.current = pendingSignalRef.current
      }
    }

    const beginDecision = (signal: Signal) => {
      transitionState('deciding')
      setHeadTurn(signal.point.x >= posRef.current.x ? 'right' : 'left')
      setExplanationText(signal.text)
      commitSteps(signal)

      if (timerRef.current) clearTimeout(timerRef.current)
      const reaction = REACTION_MIN + Math.random() * (REACTION_MAX - REACTION_MIN)
      timerRef.current = setTimeout(() => {
        targetRef.current = signal
        setHeadTurn('none')
        transitionState('walking')
      }, reaction)
    }

    const step = () => {
      const state = stateRef.current

      if ((state === 'idle' || state === 'observing') && pendingSignalRef.current) {
        transitionState('observing')
        beginDecision(pendingSignalRef.current)
        pendingSignalRef.current = null
      }

      if (state === 'walking' && targetRef.current) {
        const tx = targetRef.current.point.x
        const ty = targetRef.current.point.y
        const dx = tx - posRef.current.x
        const dy = ty - posRef.current.y
        const dist = Math.hypot(dx, dy)

        const dirX = dist > 0.001 ? dx / dist : 0
        const dirY = dist > 0.001 ? dy / dist : 0
        const desiredSpeed = dist < 80 ? MAX_SPEED * (dist / 80) : MAX_SPEED
        const currentSpeed = Math.hypot(velRef.current.x, velRef.current.y)

        const nextSpeed = desiredSpeed >= currentSpeed
          ? lerp(currentSpeed, desiredSpeed, ACCEL)
          : lerp(currentSpeed, desiredSpeed, BRAKE)

        velRef.current.x = dirX * nextSpeed
        velRef.current.y = dirY * nextSpeed
        posRef.current.x += velRef.current.x
        posRef.current.y += velRef.current.y

        if (velRef.current.x > 0.03) setDirection('right')
        if (velRef.current.x < -0.03) setDirection('left')

        setPosition({ x: posRef.current.x, y: posRef.current.y })

        if (dist <= ARRIVE_RADIUS && currentSpeed <= 0.25) {
          velRef.current = { x: 0, y: 0 }
          posRef.current = { x: tx, y: ty }
          setPosition(posRef.current)
          transitionState('explaining')

          if (timerRef.current) clearTimeout(timerRef.current)
          timerRef.current = setTimeout(() => {
            if (timerRef.current) clearTimeout(timerRef.current)
            timerRef.current = setTimeout(() => {
              targetRef.current = null
              if (queuedSignalRef.current) {
                pendingSignalRef.current = queuedSignalRef.current
                queuedSignalRef.current = null
                transitionState('observing')
              } else {
                transitionState('idle')
                setExplanationText('')
              }
            }, EXPLAIN_MS)
          }, PRE_EXPLAIN_PAUSE_MS)
        }
      }

      if (state === 'idle') {
        velRef.current.x *= 0.9
        velRef.current.y *= 0.9
      }

      rafRef.current = requestAnimationFrame(step)
    }

    collectSignalElements()
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', collectSignalElements)
    window.addEventListener('scroll', collectSignalElements)
    rafRef.current = requestAnimationFrame(step)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', collectSignalElements)
      window.removeEventListener('scroll', collectSignalElements)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const headTransform = useMemo(() => {
    if (headTurn === 'left') return 'translateX(-2px)'
    if (headTurn === 'right') return 'translateX(2px)'
    return 'none'
  }, [headTurn])

  if (!visible) return null

  return (
    <div className="fixed z-[100] pointer-events-none" style={{ left: `${position.x}px`, top: `${position.y}px`, willChange: 'transform' }}>
      {actionState === 'explaining' && explanationText && (
        <div
          className="absolute -top-16 left-1/2 -translate-x-1/2 bg-gray-900/90 border border-cyan-500/50 text-cyan-50 text-xs px-4 py-2 rounded-lg shadow-lg whitespace-nowrap overflow-hidden backdrop-blur-sm"
          style={{ animation: 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
        >
          <span className="font-mono typing-effect pr-2">Explaining: {explanationText}</span>
          <div className="absolute -bottom-2 left-1/2 w-4 h-4 bg-gray-900/90 border-r border-b border-cyan-500/50 transform -translate-x-1/2 rotate-45" />
        </div>
      )}

      <div
        style={{
          transform: `translate(-50%, -50%) scaleX(${direction === 'left' ? -1 : 1})`,
          transition: actionState === 'walking' ? 'none' : 'transform 0.6s ease-in-out',
          animation: actionState === 'walking' ? 'bounce 0.6s infinite alternate' : 'breathe 3.2s ease-in-out infinite',
        }}
      >
        {!useFallbackSvg && (
          <img
            src={AVATAR_SOURCES[avatarSrcIndex]}
            alt="Developer character"
            width={88}
            height={116}
            style={{ objectFit: 'contain', transform: 'translate(-14px, -52px)' }}
            onError={() => {
              if (avatarSrcIndex < AVATAR_SOURCES.length - 1) {
                setAvatarSrcIndex((idx) => idx + 1)
                return
              }
              setUseFallbackSvg(true)
            }}
          />
        )}

        {useFallbackSvg && (
          <svg width="60" height="75" viewBox="0 0 48 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="miniGlow">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect x="11" y="28" width="26" height="22" rx="6" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="1" filter="url(#miniGlow)" />
            <text x="16" y="40" fontFamily="monospace" fontSize="4" fill="#00F5FF" opacity="0.9">{'</>'}</text>

            <rect x="3" y={actionState === 'explaining' ? 28 : 30} width="8" height="4" rx="2" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="0.8" style={{ transition: 'y 0.3s' }} />
            <rect x="37" y={actionState === 'explaining' ? 28 : 30} width="8" height="4" rx="2" fill="#1A1A2E" stroke="#00F5FF" strokeWidth="0.8" style={{ transition: 'y 0.3s' }} />

            <rect x="14" y="47" width="7" height={actionState === 'walking' ? '12' : '10'} rx="3" fill="#0F3460" stroke="#00F5FF" strokeWidth="0.8" />
            <rect x="27" y="47" width="7" height={actionState === 'walking' ? '10' : '12'} rx="3" fill="#0F3460" stroke="#00F5FF" strokeWidth="0.8" />
            <ellipse cx="17.5" cy={actionState === 'walking' ? 59 : 57} rx="5" ry="2.5" fill="#FF6B35" />
            <ellipse cx="30.5" cy={actionState === 'walking' ? 57 : 59} rx="5" ry="2.5" fill="#FF6B35" />

            <rect x="20" y="23" width="8" height="6" rx="3" fill="#F4C5A0" />

            <g style={{ transform: headTransform, transition: 'transform 0.3s ease' }}>
              <circle cx="24" cy="17" r="11" fill="#F4C5A0" stroke="#FFD700" strokeWidth="1" filter="url(#miniGlow)" />
              <path d="M13 13 Q14 5 24 4 Q34 5 35 13 Q32 8 24 8 Q16 8 13 13Z" fill="#1A0A00" />

              <circle cx="20" cy="16" r={actionState === 'deciding' || actionState === 'explaining' ? 2.5 : 2} fill="white" />
              <circle cx="28" cy="16" r={actionState === 'deciding' || actionState === 'explaining' ? 2.5 : 2} fill="white" />

              <circle cx={direction === 'right' ? 20.5 : 19.5} cy="16.5" r="1.2" fill="#1A0A00" />
              <circle cx={direction === 'right' ? 28.5 : 27.5} cy="16.5" r="1.2" fill="#1A0A00" />

              <rect x="16" y="14" width="7" height="4" rx="1.5" fill="none" stroke="#00F5FF" strokeWidth="0.8" opacity="0.9" />
              <rect x="25" y="14" width="7" height="4" rx="1.5" fill="none" stroke="#00F5FF" strokeWidth="0.8" opacity="0.9" />

              {actionState === 'explaining' ? (
                <ellipse cx="24" cy="22" rx="2" ry="1.5" fill="#C0622A" />
              ) : (
                <path d="M20 21 Q24 24 28 21" stroke="#C0622A" strokeWidth="1" strokeLinecap="round" fill="none" />
              )}
            </g>
          </svg>
        )}
      </div>

      <div className="absolute left-[72px] top-[-6px] text-[10px] font-mono text-cyan-300/80 bg-cyan-500/10 border border-cyan-500/20 rounded-md px-2 py-1">
        {actionState}
      </div>

      {steps.length > 0 && (
        <div className="absolute left-[72px] top-[22px] text-[9px] leading-4 font-mono text-white/70 bg-black/35 border border-white/10 rounded-md p-2 min-w-[180px]">
          {steps.map((step, idx) => (
            <div key={`${step.targetId}-${step.action}-${idx}`}>
              {step.action}: {step.easing} | {step.duration} | dly {step.delay}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
