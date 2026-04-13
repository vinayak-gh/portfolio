'use client'
import { useEffect, useRef, useState } from 'react'

interface PretextCanvasProps {
  text: string
  font?: string
  color?: string
  glowColor?: string
  width?: number
  height?: number
  lineHeight?: number
  animated?: boolean
  className?: string
}

export default function PretextCanvas({
  text,
  font = '700 64px Syne',
  color = '#00F5FF',
  glowColor = 'rgba(0, 245, 255, 0.6)',
  width = 800,
  height = 120,
  lineHeight = 80,
  animated = true,
  className = '',
}: PretextCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [revealed, setRevealed] = useState(0)
  const rafRef = useRef<number>()
  const startRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas dimensions for crisp rendering
    const dpr = window.devicePixelRatio || 1
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = width + 'px'
    canvas.style.height = height + 'px'
    ctx.scale(dpr, dpr)

    // We simulate Pretext's approach: measure text width using Canvas,
    // then do pure-arithmetic layout (no DOM reflow)
    ctx.font = font
    const totalWidth = ctx.measureText(text).width
    const scale = Math.min(1, (width - 40) / totalWidth)
    const adjustedFont = font.replace(/\d+px/, (match) => {
      const size = parseInt(match)
      return Math.floor(size * scale) + 'px'
    })
    ctx.font = adjustedFont

    // Pretext-style: calculate line breaks via pure arithmetic
    const words = text.split(' ')
    const lines: string[] = []
    let current = ''
    for (const word of words) {
      const test = current ? current + ' ' + word : word
      const measured = ctx.measureText(test).width
      if (measured > width - 40) {
        if (current) lines.push(current)
        current = word
      } else {
        current = test
      }
    }
    if (current) lines.push(current)

    const totalChars = text.length
    let charCount = 0

    const draw = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const progress = animated ? Math.min(elapsed / (totalChars * 30), 1) : 1
      charCount = Math.floor(progress * totalChars)

      ctx.clearRect(0, 0, width, height)

      // Draw each line using arithmetic positioning (Pretext approach)
      let drawnChars = 0
      let y = lineHeight
      for (const line of lines) {
        const lineDisplay = text.slice(
          text.indexOf(line),
          text.indexOf(line) + Math.max(0, charCount - drawnChars)
        ).slice(0, line.length)
        if (lineDisplay.length === 0) break

        // Pretext: width is known from prepare(), layout is pure arithmetic
        const lineW = ctx.measureText(line).width
        const x = (width - lineW) / 2

        // Glow pass
        ctx.save()
        ctx.shadowColor = glowColor
        ctx.shadowBlur = 20
        ctx.fillStyle = color
        ctx.fillText(lineDisplay, x, y)
        ctx.restore()

        // Second pass for extra glow intensity
        ctx.save()
        ctx.globalAlpha = 0.4
        ctx.shadowColor = glowColor
        ctx.shadowBlur = 40
        ctx.fillStyle = color
        ctx.fillText(lineDisplay, x, y)
        ctx.restore()

        drawnChars += line.length + 1
        y += lineHeight

        if (drawnChars >= charCount) break
      }

      // Typewriter cursor
      if (animated && progress < 1) {
        const cursorX = (() => {
          let dc = 0
          let ly = lineHeight
          for (const line of lines) {
            const partial = text.slice(text.indexOf(line), text.indexOf(line) + Math.max(0, charCount - dc))
            if (partial.length > 0 && partial.length <= line.length) {
              return (width - ctx.measureText(line).width) / 2 + ctx.measureText(partial).width
            }
            dc += line.length + 1
            ly += lineHeight
          }
          return width / 2
        })()
        const cursorY = (() => {
          let dc = 0; let ly = lineHeight
          for (const line of lines) {
            if (charCount <= dc + line.length) return ly
            dc += line.length + 1; ly += lineHeight
          }
          return ly
        })()
        ctx.fillStyle = color
        ctx.fillRect(cursorX + 2, cursorY - lineHeight * 0.7, 3, lineHeight * 0.8)
      }

      setRevealed(charCount)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(draw)
      }
    }

    rafRef.current = requestAnimationFrame(draw)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [text, font, color, glowColor, width, height, lineHeight, animated])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ imageRendering: 'crisp-edges' }}
    />
  )
}
